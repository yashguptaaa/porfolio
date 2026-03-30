"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { about, siteProfile } from "@/data/resume";
import { AnimatedNumber } from "@/components/AnimatedNumber";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={about.sectionId}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="about-heading"
          className="font-display text-3xl font-bold text-ink md:text-4xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          {about.heading}
        </motion.h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.55 }}
          >
            <div className="relative">
              <div
                className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent via-teal-highlight to-accent opacity-80 blur-md"
                aria-hidden
              />
              <div
                className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-2 border-white/20 bg-gradient-to-br from-canvas-muted to-canvas shadow-glow-sm dark:border-white/20 sm:h-64 sm:w-64"
                aria-label={`${siteProfile.fullName} portrait`}
              >
                {about.avatarSrc ? (
                  <Image
                    src={about.avatarSrc}
                    alt={about.avatarAlt}
                    width={256}
                    height={256}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 640px) 224px, 256px"
                    priority
                  />
                ) : (
                  <span className="font-display text-5xl font-bold text-gradient sm:text-6xl">
                    {siteProfile.shortName}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.08 }}
          >
            <p className="text-lg leading-relaxed text-ink-muted md:text-xl">
              {about.bio}
            </p>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {about.stats.map((stat, i) => (
                <motion.li
                  key={stat.id}
                  className="glass-panel group relative overflow-hidden p-6 transition duration-300 hover:border-accent/35 hover:shadow-glow-sm"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.06 * i,
                    duration: reduceMotion ? 0 : 0.45,
                  }}
                >
                  <p className="font-display text-3xl font-bold text-ink md:text-4xl">
                    <AnimatedNumber
                      end={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink-muted">
                    {stat.label}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
