"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { hero } from "@/data/resume";

const socialIcon = {
  github: FaGithub,
  linkedin: FaLinkedin,
  gmail: Mail,
} as const;

function useTypewriter(
  phrases: string[],
  typingMs = 75,
  holdMs = 2400,
  deleteMs = 45,
) {
  const reduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<"type" | "hold" | "delete">("type");

  const line = phrases[phraseIndex] ?? "";

  useEffect(() => {
    if (reduceMotion || phrases.length === 0) return;

    if (phase === "type") {
      if (charIndex < line.length) {
        const t = setTimeout(() => setCharIndex((c) => c + 1), typingMs);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase("hold"), typingMs);
      return () => clearTimeout(t);
    }

    if (phase === "hold") {
      const t = setTimeout(() => setPhase("delete"), holdMs);
      return () => clearTimeout(t);
    }

    if (charIndex > 0) {
      const t = setTimeout(() => setCharIndex((c) => c - 1), deleteMs);
      return () => clearTimeout(t);
    }
    setPhraseIndex((i) => (i + 1) % phrases.length);
    setPhase("type");
  }, [charIndex, deleteMs, holdMs, line.length, phase, phrases.length, reduceMotion, typingMs]);

  if (reduceMotion) return phrases[0] ?? "";
  return line.slice(0, charIndex);
}

export function Hero() {
  const typed = useTypewriter(hero.roles);
  const reduceMotion = useReducedMotion();

  const container = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: reduceMotion
          ? { duration: 0 }
          : { staggerChildren: 0.12, delayChildren: 0.15 },
      },
    }),
    [reduceMotion],
  );

  const item = useMemo(
    () => ({
      hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: reduceMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      },
    }),
    [reduceMotion],
  );

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-canvas"
        aria-hidden
      >
        <div
          className="absolute inset-0 animate-grid-shift bg-grid-fade opacity-50 dark:opacity-35"
          style={{ backgroundSize: "48px 48px" }}
        />
        <div className="noise-overlay absolute inset-0" />
        <div className="absolute -left-1/4 top-1/4 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -right-1/4 bottom-1/4 h-[380px] w-[380px] rounded-full bg-teal-highlight/15 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          variants={container}
          initial="show"
          animate="show"
          className="max-w-4xl"
        >
          <motion.p
            variants={item}
            className="mb-4 font-mono text-sm tracking-widest text-teal-highlight"
          >
            {hero.tagline}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={item}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.5rem]"
          >
            {hero.name.split(" ").map((word, i) => (
              <span key={word + String(i)} className={i === 1 ? "text-gradient" : ""}>
                {word}
                {i === 0 ? "\u00A0" : ""}
              </span>
            ))}
          </motion.h1>
          <motion.div variants={item} className="mt-6 min-h-[2.5rem] sm:min-h-[3rem]">
            <p className="font-display text-xl text-ink-muted sm:text-2xl md:text-3xl">
              <span className="text-ink">I build as a </span>
              <span className="font-semibold text-accent" aria-live="polite">
                {typed}
                <span className="ml-1 inline-block h-8 w-0.5 animate-pulse bg-accent align-middle" />
              </span>
            </p>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition hover:bg-accent-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-canvas"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              download
              className="inline-flex items-center justify-center rounded-xl border-2 border-accent/50 bg-transparent px-8 py-3.5 text-sm font-semibold text-accent transition hover:border-accent hover:bg-accent/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-canvas"
            >
              {hero.secondaryCta.label}
            </a>
          </motion.div>
          <motion.ul
            variants={item}
            className="mt-12 flex gap-4"
            aria-label="Social profiles"
          >
            {hero.socials.map((s) => {
              const Icon = socialIcon[s.platform];
              return (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-muted transition hover:-translate-y-1 hover:border-accent/40 hover:text-accent hover:shadow-glow-sm dark:border-white/10 dark:bg-white/5 dark:hover:shadow-glow-sm"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted transition hover:text-accent"
        aria-label="Scroll to about section"
        animate={reduceMotion ? {} : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      >
        <ArrowDown className="h-7 w-7" aria-hidden />
      </motion.a>
    </section>
  );
}
