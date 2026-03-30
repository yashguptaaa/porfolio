"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { contact, hero } from "@/data/resume";

export function Contact() {
  const reduceMotion = useReducedMotion();
  const formspreeId = contact.formspreeFormId;
  const formAction = formspreeId
    ? `https://formspree.io/f/${formspreeId}`
    : null;

  return (
    <section
      id={contact.sectionId}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold text-ink md:text-4xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-4 text-lg text-ink-muted">{contact.subtext}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-8 py-4 text-base font-semibold text-white shadow-glow transition hover:bg-accent-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-canvas sm:w-auto"
            >
              <Mail className="h-5 w-5 shrink-0" aria-hidden />
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phoneTel}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-accent/50 px-8 py-4 text-base font-semibold text-accent transition hover:border-accent hover:bg-accent/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-canvas sm:w-auto"
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden />
              <span className="tabular-nums">{contact.phoneLabel}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="mx-auto mt-16 max-w-xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.1 }}
        >
          <div className="glass-panel p-6 md:p-8">
            {formAction ? (
              <form
                action={formAction}
                method="POST"
                className="flex flex-col gap-5"
              >
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-white/5"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-white/5"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Message"
                    className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-white/5"
                  />
                </div>
                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-white shadow-glow-sm transition hover:bg-accent-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Send className="h-4 w-4" aria-hidden />
                  Send message
                </button>
              </form>
            ) : (
              <p className="text-center text-sm text-ink-muted">
                Add{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs dark:bg-white/10">
                  NEXT_PUBLIC_FORMSPREE_ID
                </code>{" "}
                to enable the contact form, or use the email button above.
              </p>
            )}
          </div>
        </motion.div>

        <motion.ul
          className="mt-12 flex justify-center gap-4"
          aria-label="Social links"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {hero.socials
            .filter((s) => s.platform !== "gmail")
            .map((s) => {
              const Icon = s.platform === "github" ? FaGithub : FaLinkedin;
              return (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-muted transition hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/5"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              );
            })}
        </motion.ul>
      </div>
    </section>
  );
}
