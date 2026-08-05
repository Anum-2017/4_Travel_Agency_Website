"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = React.useState(prefersReducedMotion ? value : 0);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-900 dark:from-sky-950 dark:via-slate-900 dark:to-cyan-950" />
      <div className="absolute top-0 left-1/4 size-64 rounded-full bg-orange-400/20 blur-3xl" />

      <AnimatedSection className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <AnimatedItem key={stat.id}>
              <StatCard stat={stat} />
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}

function StatCard({ stat }: { stat: (typeof stats)[number] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-2xl border border-white/15 bg-white/5 px-6 py-8 backdrop-blur"
    >
      <p className="font-display text-4xl font-bold text-white sm:text-5xl">
        <Counter value={stat.value} suffix={stat.suffix} />
      </p>
      <p className="mt-2 text-sm font-medium tracking-wide text-sky-200 uppercase">
        {stat.label}
      </p>
    </motion.div>
  );
}
