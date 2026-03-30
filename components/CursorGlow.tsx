"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled || reduceMotion) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, reduceMotion]);

  useEffect(() => {
    if (!enabled || reduceMotion) {
      document.body.classList.remove("cursor-glow-active");
      return;
    }
    document.body.classList.add("cursor-glow-active");
    return () => document.body.classList.remove("cursor-glow-active");
  }, [enabled, reduceMotion]);

  if (!enabled || reduceMotion) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[15] hidden lg:block"
        aria-hidden
      >
        <motion.div
          className="pointer-events-none absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px] mix-blend-screen"
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: "spring", damping: 28, stiffness: 280, mass: 0.4 }}
        />
        <motion.div
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60 bg-accent/30 shadow-[0_0_20px_rgba(108,99,255,0.6)]"
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: "spring", damping: 32, stiffness: 400, mass: 0.25 }}
        />
      </div>
    </>
  );
}
