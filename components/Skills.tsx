"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillCategories, skillsSection } from "@/data/resume";
import { SkillIcon } from "@/components/SkillIcon";

const container = {
  hidden: { opacity: 0 },
  show: (reduce: boolean) => ({
    opacity: 1,
    transition: reduce
      ? { duration: 0 }
      : { staggerChildren: 0.04, delayChildren: 0.06 },
  }),
};

const badge = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: (reduce: boolean) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={skillsSection.sectionId}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="skills-heading"
          className="font-display text-3xl font-bold text-ink md:text-4xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          {skillsSection.heading}
        </motion.h2>
        <div className="mt-14 flex flex-col gap-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : 0.05 * ci,
              }}
            >
              <h3 className="mb-4 font-display text-lg font-semibold text-teal-highlight">
                {cat.title}
              </h3>
              <motion.ul
                className="flex flex-wrap gap-3"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                custom={reduceMotion}
              >
                {cat.items.map((item) => (
                  <motion.li
                    key={`${cat.title}-${item.name}`}
                    variants={badge}
                    custom={reduceMotion}
                    className="group"
                  >
                    <span className="glass-panel flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium text-ink transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-sm">
                      <SkillIcon
                        iconKey={item.iconKey}
                        className="h-4 w-4 text-accent transition group-hover:text-teal-highlight"
                      />
                      {item.name}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
