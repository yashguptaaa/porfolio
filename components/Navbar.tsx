"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { profileImage } from "@/data/profile-image";
import { navLinks, siteProfile } from "@/data/resume";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/60 bg-white/80 py-3 shadow-lg shadow-slate-200/30 backdrop-blur-xl dark:border-white/5 dark:bg-canvas/75 dark:shadow-card"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-canvas"
            aria-label={`${siteProfile.fullName}, home`}
          >
            <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-xl shadow-glow-sm ring-2 ring-accent/30 transition-transform duration-300 group-hover:scale-105 dark:ring-accent/40">
              {profileImage.src ? (
                <Image
                  src={profileImage.src}
                  alt={profileImage.alt}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                  sizes="40px"
                  priority
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent to-teal-highlight font-display text-lg font-bold text-white">
                  {siteProfile.shortName}
                </span>
              )}
            </span>
            <span className="hidden font-display text-sm font-semibold text-ink sm:block">
              {siteProfile.fullName.split(" ")[0]}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink transition hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/5"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" aria-hidden />
              ) : (
                <Moon className="h-5 w-5" aria-hidden />
              )}
            </button>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-white/5"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
              aria-label="Close menu overlay"
              onClick={closeDrawer}
            />
            <motion.div
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[min(100%,320px)] flex-col border-l border-slate-200 bg-white/95 p-6 pt-24 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-canvas-muted/95 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a
                      href={link.href}
                      onClick={closeDrawer}
                      className="block rounded-xl px-4 py-3 text-lg font-medium text-ink hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
