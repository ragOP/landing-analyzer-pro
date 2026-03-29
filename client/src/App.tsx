import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Hero } from "./components/Hero";
import { LoadingAnalyzer } from "./components/LoadingAnalyzer";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { UrlInputCard } from "./components/UrlInputCard";
import type { AnalyzeSuccess } from "./types";

export default function App() {
  const [url, setUrl] = useState("https://www.canadaloanprogram.org/engpng2.html");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeSuccess | null>(null);

  const analyze = useCallback(async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      toast.error("Enter a URL");
      return;
    }
    try {
      new URL(trimmed);
    } catch {
      toast.error("Invalid URL format");
      return;
    }
    if (!/^https?:\/\//i.test(trimmed)) {
      toast.error("URL must start with http:// or https://");
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        toast.error(body.error || `Request failed (${res.status})`);
        return;
      }
      setResult(body as AnalyzeSuccess);
      toast.success("Analysis complete");
    } catch {
      toast.error("Network error — is the API running on port 3001?");
    } finally {
      setLoading(false);
    }
  }, [url]);

  const exportJson = useCallback(() => {
    if (!result) return;
    const blob = new Blob(
      [JSON.stringify({ ctas: result.ctas, scripts: result.scripts, trackers: result.trackers }, null, 2)],
      { type: "application/json" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `landing-analyze-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast.success("Download started");
  }, [result]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-slate-900 via-[#0f172a] to-[#020617]" />
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.35] bg-[length:48px_48px] bg-grid-slate"
        style={{ maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)" }}
      />
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none fixed bottom-0 right-0 h-80 w-80 rounded-full bg-violet-600/15 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Hero />
        <div className="mx-auto mt-12 max-w-3xl space-y-8">
          <UrlInputCard url={url} onUrlChange={setUrl} onSubmit={analyze} disabled={loading} />
          <AnimatePresence mode="wait">
            {loading ? (
              <LoadingAnalyzer key="load" />
            ) : result ? (
              <ResultsDashboard key="res" data={result} onExport={exportJson} />
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
