'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export function StatCounter({ value, suffix = '', label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (inView) setDisplay(value);
      return;
    }
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    function step(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      if (current !== start) {
        start = current;
        setDisplay(current);
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, prefersReduced]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-border bg-surface/80 p-6 transition-colors hover:border-ember/40"
    >
      <div className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {display}
        <span className="text-ember">{suffix}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-ash">{label}</p>
    </div>
  );
}
