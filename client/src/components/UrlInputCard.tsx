import { motion } from "framer-motion";
import { ArrowRight, Link2 } from "lucide-react";

type Props = {
  url: string;
  onUrlChange: (v: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

export function UrlInputCard({ url, onUrlChange, onSubmit, disabled }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative overflow-hidden p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-violet-600/15 blur-3xl" />

      <div className="relative flex flex-col gap-4">
        <label htmlFor="url" className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <Link2 className="h-4 w-4 text-indigo-400" />
          Target URL
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !disabled && onSubmit()}
            placeholder="https://example.com/landing"
            className="min-h-[52px] flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-4 text-slate-100 placeholder:text-slate-600 outline-none ring-0 transition focus:border-indigo-500/50 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.2)]"
            disabled={disabled}
          />
          <motion.button
            type="button"
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            onClick={onSubmit}
            disabled={disabled}
            className="group relative inline-flex min-h-[52px] items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="relative z-10 flex items-center gap-2">
              Analyze
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 transition group-hover:opacity-100" />
          </motion.button>
        </div>
        <p className="text-xs text-slate-500">
          Waits for <code className="rounded bg-white/5 px-1.5 py-0.5 text-indigo-200/80">networkidle2</code>{" "}
          (up to 60s). Heavy SPAs may take longer.
        </p>
      </div>
    </motion.section>
  );
}
