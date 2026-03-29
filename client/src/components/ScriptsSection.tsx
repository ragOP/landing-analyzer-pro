import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Copy, FileCode2 } from "lucide-react";
import { useState } from "react";
import type { ScriptEntry } from "../types";
import { copyText } from "../lib/copy";

type Props = { scripts: ScriptEntry[] };

export function ScriptsSection({ scripts }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/[0.03]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 text-indigo-300">
            <FileCode2 className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display font-semibold text-white">Scripts</p>
            <p className="text-xs text-slate-500">{scripts.length} tags · external + inline</p>
          </div>
        </div>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="h-5 w-5 text-slate-500" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/[0.06]"
          >
            <ul className="max-h-[480px] divide-y divide-white/[0.05] overflow-y-auto">
              {scripts.map((s) => {
                const block = s.src
                  ? `src: ${s.src}\ntype: ${s.type}\nasync: ${s.async}\ndefer: ${s.defer}`
                  : `inline (${s.type})\n${s.inline || "(empty)"}`;
                return (
                  <li key={s.index} className="px-5 py-4 transition hover:bg-white/[0.02]">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="rounded-md bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        #{s.index}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(block, "Script copied")}
                        className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-400 hover:text-indigo-200"
                        title="Copy"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {s.src ? (
                      <p className="mt-2 break-all font-mono text-xs text-indigo-200/90">{s.src}</p>
                    ) : (
                      <pre className="mt-2 max-h-36 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-slate-400">
                        {s.inline || "—"}
                      </pre>
                    )}
                    <p className="mt-2 text-[10px] text-slate-600">
                      {s.type} · async={String(s.async)} · defer={String(s.defer)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
