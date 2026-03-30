"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { experience, experienceSection } from "@/data/resume";

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={experienceSection.sectionId}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="experience-heading"
          className="font-display text-3xl font-bold text-ink md:text-4xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          {experienceSection.heading}
        </motion.h2>

        <div className="relative mt-16 md:pl-4">
          <div
            className="absolute bottom-0 left-[27px] top-2 hidden w-px md:block"
            aria-hidden
          >
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-accent via-teal-highlight to-accent/25"
              initial={{ scaleY: reduceMotion ? 1 : 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: reduceMotion ? 0 : 1.15,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
            />
          </div>

          <ol className="flex flex-col gap-12 md:gap-16">
            {experience.map((job, index) => {
              const flip = job.align === "right";
              return (
                <li key={job.id}>
                  <div
                    className={`flex flex-col gap-6 md:flex-row md:items-stretch ${
                      flip ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className="relative hidden w-14 shrink-0 md:flex md:justify-center"
                      aria-hidden
                    >
                      <div className="absolute top-10 z-10 h-3.5 w-3.5 rounded-full border-2 border-accent bg-canvas shadow-[0_0_14px_rgba(108,99,255,0.75)]" />
                    </div>
                    <motion.article
                      className="min-w-0 flex-1"
                      initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : flip ? 40 : -40,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.55,
                        delay: reduceMotion ? 0 : 0.07 * index,
                        ease: [0.22, 1, 0.36, 1] as const,
                      }}
                    >
                      <div className="glass-panel group h-full p-6 transition duration-300 hover:border-accent/35 hover:shadow-glow-sm md:p-8">
                        <div className="flex flex-wrap items-start gap-4">
                          <div
                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-display text-lg font-bold text-accent dark:border-white/10 dark:bg-white/5"
                            aria-hidden
                          >
                            {job.company
                              .split(" ")
                              .map((w) => w[0])
                              .join("")
                              .slice(0, 3)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                                {job.role}
                              </span>
                              <span className="inline-flex rounded-full border border-slate-200 px-3 py-1 text-xs text-ink-muted dark:border-white/10">
                                {job.period}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                              {job.company}
                            </h3>
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                              {job.location}
                            </p>
                            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                              {job.bullets.map((b) => (
                                <li key={b} className="relative pl-5">
                                  <span
                                    className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-teal-highlight"
                                    aria-hidden
                                  />
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
