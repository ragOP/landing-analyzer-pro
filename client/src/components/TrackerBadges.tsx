import { motion } from "framer-motion";
import type { Tracker } from "../types";

const accentClass: Record<string, string> = {
  fb: "from-blue-500 to-sky-400 border-blue-400/30 text-blue-100",
  ga: "from-emerald-500 to-teal-400 border-emerald-400/30 text-emerald-100",
  gtm: "from-orange-500 to-amber-400 border-orange-400/30 text-orange-100",
  tt: "from-slate-100 to-slate-300 border-white/20 text-slate-900",
  in: "from-sky-600 to-blue-700 border-sky-400/30 text-sky-100",
  x: "from-slate-700 to-slate-900 border-slate-500/30 text-slate-100",
  pin: "from-rose-600 to-red-500 border-rose-400/30 text-rose-50",
  hj: "from-violet-500 to-purple-400 border-violet-400/30 text-violet-100",
  mp: "from-fuchsia-600 to-pink-500 border-fuchsia-400/30 text-fuchsia-50",
  sg: "from-cyan-500 to-blue-500 border-cyan-400/30 text-cyan-50",
  hs: "from-orange-600 to-orange-400 border-orange-400/30 text-orange-50",
  ic: "from-indigo-600 to-blue-500 border-indigo-400/30 text-indigo-50",
  cr: "from-amber-600 to-yellow-500 border-amber-400/30 text-amber-50",
};

function badgeStyle(accent: string) {
  return accentClass[accent] || "from-indigo-600 to-violet-600 border-indigo-400/30 text-white";
}

type Props = { trackers: Tracker[] };

export function TrackerBadges({ trackers }: Props) {
  if (!trackers.length) {
    return (
      <p className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-6 text-center text-sm text-slate-500">
        No common trackers detected in scripts / HTML heuristics.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {trackers.map((t, i) => (
        <motion.span
          key={t.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.04 }}
          whileHover={{ scale: 1.04, y: -1 }}
          className={`inline-flex items-center rounded-lg border bg-gradient-to-r px-3 py-1.5 text-xs font-semibold uppercase tracking-wide shadow-md ${badgeStyle(t.accent)}`}
        >
          <span className="mr-2 rounded bg-black/20 px-1.5 py-0.5 text-[10px]">{t.accent}</span>
          {t.label}
        </motion.span>
      ))}
    </div>
  );
}
