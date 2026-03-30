"use client";

import { motion, useReducedMotion } from "framer-motion";
import { metrics, metricsSection } from "@/data/resume";
import { AnimatedNumber } from "@/components/AnimatedNumber";

export function Metrics() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={metricsSection.sectionId}
      className="scroll-mt-24 border-y border-white/5 bg-canvas-muted/80 py-20 dark:border-white/5 dark:bg-canvas-muted/50 border-slate-200/60 bg-slate-100/80"
      aria-labelledby="metrics-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          id="metrics-heading"
          className="sr-only"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {metricsSection.heading}
        </motion.h2>
        <ul className="grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-4 lg:gap-6">
          {metrics.map((m, i) => (
            <motion.li
              key={m.id}
              className="text-center"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : 0.06 * i,
              }}
            >
              <p className="font-display text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
                <AnimatedNumber
                  end={m.value}
                  prefix={m.prefix}
                  suffix={m.suffix}
                  decimals={m.decimals}
                />
              </p>
              <p className="mt-2 text-xs font-medium text-ink-muted md:text-sm">
                {m.label}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
