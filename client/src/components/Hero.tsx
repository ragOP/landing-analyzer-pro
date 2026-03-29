import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-200/90 backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-violet-300" />
        Puppeteer-powered · Full DOM capture
      </motion.div>
      <h1
        className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <span className="text-gradient">Landing Analyzer</span>
        <span className="text-slate-100"> Pro</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
        Deconstruct any landing page: CTAs, every script tag, and known tracking pixels — in one
        premium dashboard.
      </p>
    </motion.header>
  );
}
