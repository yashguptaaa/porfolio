"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { ProjectLinkType } from "@/data/resume";
import { projects, projectsSection } from "@/data/resume";

const linkIcon: Record<ProjectLinkType, typeof FaGithub | typeof ExternalLink> = {
  github: FaGithub,
  live: ExternalLink,
};

export function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={projectsSection.sectionId}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="projects-heading"
          className="font-display text-3xl font-bold text-ink md:text-4xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          {projectsSection.heading}
        </motion.h2>

        <ul className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.1 * i,
              }}
            >
              <article className="glass-panel group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                <div
                  className="h-1 w-full bg-gradient-to-r from-accent via-teal-highlight to-accent opacity-90"
                  aria-hidden
                />
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-display text-xl font-bold text-ink md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-teal-highlight">
                    {project.subtitle}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <span className="inline-block rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-ink-muted dark:border-white/10 dark:bg-white/5 border-slate-200 bg-slate-50">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink-muted">
                    {project.bullets.map((b) => (
                      <li key={b} className="relative pl-4">
                        <span
                          className="absolute left-0 top-2 h-1 w-1 rounded-full bg-accent"
                          aria-hidden
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((link) => {
                      const Icon = linkIcon[link.type];
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/50 hover:text-accent dark:border-white/10 dark:bg-white/5"
                        >
                          <Icon className="h-4 w-4" aria-hidden />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
