import { motion } from "framer-motion";
import { Download, Globe } from "lucide-react";
import type { AnalyzeSuccess } from "../types";
import { copyText } from "../lib/copy";
import { CTACard } from "./CTACard";
import { ScriptsSection } from "./ScriptsSection";
import { TrackerBadges } from "./TrackerBadges";

type Props = {
  data: AnalyzeSuccess;
  onExport: () => void;
};

export function ResultsDashboard({ data, onExport }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-8"
    >
      <div className="glass-panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg">
            <Globe className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{data.meta.title}</h2>
            <p className="mt-1 break-all text-sm text-indigo-200/80">{data.meta.finalUrl}</p>
            <p className="mt-2 text-xs text-slate-500">Requested: {data.url}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              copyText(JSON.stringify({ ctas: data.ctas, scripts: data.scripts, trackers: data.trackers }, null, 2), "JSON copied")
            }
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-indigo-500/40 hover:bg-indigo-500/10"
          >
            Copy all JSON
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onExport}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </motion.button>
        </div>
      </div>

      <section>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">Detected trackers</h3>
        <TrackerBadges trackers={data.trackers} />
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-white">CTAs</h3>
          <span className="text-sm text-slate-500">{data.ctas.length} items</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {data.ctas.map((c, i) => (
            <CTACard key={`${c.kind}-${i}-${c.text.slice(0, 24)}`} cta={c} index={i} />
          ))}
        </div>
      </section>

      <section>
        <ScriptsSection scripts={data.scripts} />
      </section>
    </motion.div>
  );
}
