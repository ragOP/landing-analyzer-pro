import express from "express";
import cors from "cors";

const PORT = Number(process.env.PORT) || 3001;
const NAV_TIMEOUT_MS = Number(process.env.NAV_TIMEOUT_MS) || 60000;

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: "32kb" }));

function isValidHttpUrl(string) {
  try {
    const u = new URL(string);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Detect marketing / analytics trackers from script sources and page text.
 */
function detectTrackers(scripts, pageHtml) {
  const haystack =
    pageHtml +
    "\n" +
    scripts
      .map((s) => `${s.src || ""}\n${s.inlineSnippet || ""}`)
      .join("\n");

  const defs = [
    {
      id: "facebook-pixel",
      label: "Facebook Pixel",
      accent: "fb",
      patterns: [/fbq\s*\(/i, /connect\.facebook\.net\/.*fbevents/i, /facebook\.com\/tr\?/i],
    },
    {
      id: "google-analytics-4",
      label: "Google Analytics (gtag)",
      accent: "ga",
      patterns: [/googletagmanager\.com\/gtag\/js/i, /\bgtag\s*\(/i],
    },
    {
      id: "google-analytics-ua",
      label: "Google Analytics (Universal)",
      accent: "ga",
      patterns: [/google-analytics\.com\/analytics\.js/i, /google-analytics\.com\/ga\.js/i, /\bga\s*\(\s*['"]create['"]/i],
    },
    {
      id: "google-tag-manager",
      label: "Google Tag Manager",
      accent: "gtm",
      patterns: [/googletagmanager\.com\/gtm\.js/i, /googletagmanager\.com\/ns\.html/i],
    },
    {
      id: "data-layer",
      label: "dataLayer (often GTM / tags)",
      accent: "gtm",
      patterns: [/\bdataLayer\s*=\s*\[/i, /\bwindow\.dataLayer\b/i],
    },
    {
      id: "tiktok-pixel",
      label: "TikTok Pixel",
      accent: "tt",
      patterns: [/analytics\.tiktok\.com/i, /\bttq\./i],
    },
    {
      id: "linkedin-insight",
      label: "LinkedIn Insight Tag",
      accent: "in",
      patterns: [/snap\.licdn\.com\/li\.lms-analytics/i, /linkedin\.com\/px/i],
    },
    {
      id: "twitter-pixel",
      label: "X (Twitter) Pixel",
      accent: "x",
      patterns: [/static\.ads-twitter\.com/i, /twq\s*\(/i],
    },
    {
      id: "pinterest-tag",
      label: "Pinterest Tag",
      accent: "pin",
      patterns: [/pintrk\s*\(/i, /s\.pinimg\.com\/ct\/core\.js/i],
    },
    {
      id: "hotjar",
      label: "Hotjar",
      accent: "hj",
      patterns: [/static\.hotjar\.com/i, /\bhj\s*\(/i],
    },
    {
      id: "mixpanel",
      label: "Mixpanel",
      accent: "mp",
      patterns: [/cdn\.mxpnl\.com/i, /\bmixpanel\./i],
    },
    {
      id: "segment",
      label: "Segment",
      accent: "sg",
      patterns: [/cdn\.segment\.com\/analytics\.js/i, /\banalytics\.load\s*\(/i],
    },
    {
      id: "hubspot",
      label: "HubSpot",
      accent: "hs",
      patterns: [/js\.hs-scripts\.com/i, /js\.hsforms\.net/i, /hubspot\.com/i],
    },
    {
      id: "intercom",
      label: "Intercom",
      accent: "ic",
      patterns: [/widget\.intercom\.io/i, /intercomSettings/i],
    },
    {
      id: "criteo",
      label: "Criteo",
      accent: "cr",
      patterns: [/dynamic\.criteo\.com/i, /\bcriteo/i],
    },
  ];

  const found = [];
  const seen = new Set();
  for (const d of defs) {
    const matched = d.patterns.some((re) => re.test(haystack));
    if (matched && !seen.has(d.id)) {
      seen.add(d.id);
      found.push({
        id: d.id,
        label: d.label,
        accent: d.accent,
      });
    }
  }
  return found;
}

/** Local dev: bundled Chrome via `puppeteer`. Render: `@sparticuz/chromium` + `puppeteer-core`. */
async function launchBrowser() {
  const sandboxArgs = ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"];

  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    const { default: puppeteer } = await import("puppeteer-core");
    return puppeteer.launch({
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
      args: sandboxArgs,
    });
  }

  if (process.env.RENDER === "true") {
    const [{ default: puppeteer }, { default: chromium }] = await Promise.all([
      import("puppeteer-core"),
      import("@sparticuz/chromium"),
    ]);
    return puppeteer.launch({
      args: [...chromium.args, ...sandboxArgs],
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    });
  }

  const { default: puppeteer } = await import("puppeteer");
  return puppeteer.launch({
    headless: true,
    args: sandboxArgs,
  });
}

async function analyzeUrl(targetUrl) {
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1365, height: 900 });
    page.setDefaultNavigationTimeout(NAV_TIMEOUT_MS);
    page.setDefaultTimeout(NAV_TIMEOUT_MS);

    await page.goto(targetUrl, {
      waitUntil: "networkidle2",
      timeout: NAV_TIMEOUT_MS,
    });

    const extracted = await page.evaluate(() => {
      const textOf = (el) => (el.innerText || el.textContent || "").trim().replace(/\s+/g, " ");

      const ctas = [];
      const seen = new Set();

      const pushCta = (el, kind) => {
        const href = el.getAttribute("href") || null;
        const onclick = el.getAttribute("onclick") || null;
        const text = textOf(el).slice(0, 500);
        const r = el.getBoundingClientRect();
        const key = `${kind}|${href || ""}|${onclick || ""}|${text.slice(0, 120)}`;
        if (seen.has(key)) return;
        seen.add(key);
        ctas.push({
          kind,
          tag: el.tagName.toLowerCase(),
          text: text || "(no visible text)",
          href,
          onclick: onclick ? onclick.slice(0, 2000) : null,
          position: {
            x: Math.round(r.x),
            y: Math.round(r.y),
            width: Math.round(r.width),
            height: Math.round(r.height),
          },
        });
      };

      document.querySelectorAll("a[href]").forEach((el) => pushCta(el, "link"));
      document.querySelectorAll("button").forEach((el) => pushCta(el, "button"));
      document.querySelectorAll('[role="button"]').forEach((el) => pushCta(el, "role-button"));
      document
        .querySelectorAll('input[type="submit"], input[type="button"], input[type="image"]')
        .forEach((el) => pushCta(el, "input"));

      const scripts = [];
      document.querySelectorAll("script").forEach((el, i) => {
        const src = el.getAttribute("src") || null;
        const type = el.getAttribute("type") || "text/javascript";
        const async = el.hasAttribute("async");
        const defer = el.hasAttribute("defer");
        const raw = el.textContent || "";
        const inlineSnippet =
          !src && raw.trim()
            ? raw.trim().slice(0, 8000) + (raw.length > 8000 ? "\n/* …truncated */" : "")
            : null;
        scripts.push({
          index: i,
          src,
          type,
          async,
          defer,
          inlineSnippet,
        });
      });

      const pageHtml = document.documentElement.outerHTML;
      return { ctas, scripts, pageHtml };
    });

    const htmlSample = extracted.pageHtml.slice(0, 500_000);
    const trackers = detectTrackers(extracted.scripts, htmlSample);

    return {
      ctas: extracted.ctas,
      scripts: extracted.scripts.map((s) => ({
        index: s.index,
        src: s.src,
        type: s.type,
        async: s.async,
        defer: s.defer,
        inline: s.inlineSnippet,
      })),
      trackers,
      meta: {
        finalUrl: page.url(),
        title: await page.title(),
      },
    };
  } finally {
    await browser.close();
  }
}

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/analyze", async (req, res) => {
  const url = req.body?.url;
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "Missing or invalid `url` in JSON body." });
  }
  const trimmed = url.trim();
  if (!isValidHttpUrl(trimmed)) {
    return res.status(400).json({ error: "URL must be a valid http(s) URL." });
  }

  try {
    const result = await analyzeUrl(trimmed);
    res.json({
      ok: true,
      url: trimmed,
      ...result,
    });
  } catch (err) {
    const msg = err?.message || String(err);
    const isTimeout =
      /timeout/i.test(msg) || err?.name === "TimeoutError";
    console.error("[analyze]", msg);
    res.status(isTimeout ? 504 : 502).json({
      ok: false,
      error: isTimeout ? "Page load timed out. Try again or use a simpler URL." : msg,
    });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Landing Analyzer API → http://localhost:${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(
      `\nPort ${PORT} is already in use (often a previous server still running).\n` +
        `  Free it:  lsof -ti:${PORT} | xargs kill -9\n` +
        `  Then run npm run dev again.\n`
    );
    process.exit(1);
  }
  throw err;
});
