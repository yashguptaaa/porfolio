"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";

export interface AnimatedNumberProps {
  end: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function AnimatedNumber({
  end,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 2.4,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <span ref={ref} className="tabular-nums tracking-tight">
      {isInView ? (
        <CountUp
          start={0}
          end={end}
          duration={duration}
          decimals={decimals}
          prefix={prefix}
          suffix={suffix}
          preserveValue
          useEasing
        />
      ) : (
        <span>
          {prefix}0{decimals > 0 ? "." + "0".repeat(decimals) : ""}
          {suffix}
        </span>
      )}
    </span>
  );
}
