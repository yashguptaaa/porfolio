"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { footer } from "@/data/resume";

export function Footer() {
  const reduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      className="border-t border-slate-200/80 bg-canvas-muted/50 py-10 dark:border-white/5 dark:bg-canvas-muted/30"
      role="contentinfo"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-sm text-ink-muted sm:text-left">
          {footer.attribution} · {year}
        </p>
        <motion.button
          type="button"
          onClick={scrollTop}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink transition hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/5"
          aria-label="Back to top"
          whileHover={reduceMotion ? {} : { y: -3 }}
          whileTap={reduceMotion ? {} : { scale: 0.96 }}
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </motion.button>
      </div>
    </footer>
  );
}
