import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export function LoadingAnalyzer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="glass-panel relative overflow-hidden p-8 text-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-violet-600/10" />
      <div className="relative mx-auto flex max-w-md flex-col items-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
        >
          <Loader2 className="h-7 w-7 text-indigo-400" />
        </motion.div>
        <div>
          <p className="font-display text-lg font-semibold text-white">Analyzing landing page…</p>
          <p className="mt-1 text-sm text-slate-400">Launching headless browser &amp; capturing DOM</p>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
            initial={{ width: "0%" }}
            animate={{ width: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
      </div>
    </motion.div>
  );
}
