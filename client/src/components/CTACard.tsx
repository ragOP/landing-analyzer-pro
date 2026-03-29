import { motion } from "framer-motion";
import { Copy, ExternalLink, MousePointerClick } from "lucide-react";
import type { CTA } from "../types";
import { copyText } from "../lib/copy";

type Props = { cta: CTA; index: number };

export function CTACard({ cta, index }: Props) {
  const payload = JSON.stringify(
    {
      text: cta.text,
      href: cta.href,
      onclick: cta.onclick,
      kind: cta.kind,
      tag: cta.tag,
      position: cta.position,
    },
    null,
    2
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.4) }}
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-white/[0.06] to-transparent p-4 shadow-lg transition hover:border-indigo-500/25 hover:shadow-indigo-500/10"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-600/10 blur-2xl transition group-hover:bg-indigo-500/15" />
      <div className="relative flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
              <MousePointerClick className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {cta.kind} · {cta.tag}
              </p>
              <p className="mt-0.5 line-clamp-3 text-sm font-medium leading-snug text-slate-100">
                {cta.text}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyText(payload, "CTA copied")}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-200"
            title="Copy CTA JSON"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
        {cta.href ? (
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 break-all text-xs text-indigo-300 hover:text-indigo-200"
          >
            {cta.href}
            <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
          </a>
        ) : (
          <p className="text-xs text-slate-500">No href</p>
        )}
        {cta.onclick && (
          <pre className="max-h-24 overflow-auto rounded-lg border border-white/5 bg-black/30 p-2 text-[11px] leading-relaxed text-slate-400">
            {cta.onclick}
          </pre>
        )}
        <p className="text-[10px] text-slate-600">
          pos: {cta.position.x},{cta.position.y} · {cta.position.width}×{cta.position.height}
        </p>
      </div>
    </motion.article>
  );
}
