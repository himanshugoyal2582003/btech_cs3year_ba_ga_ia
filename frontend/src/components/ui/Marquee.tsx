'use client';

import { cn } from '@/lib/cn';

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        'relative flex overflow-hidden border-y border-border bg-surface/50 py-5 select-none',
        className
      )}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-base to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-base to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-10">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-base font-semibold uppercase tracking-widest text-ash transition-colors hover:text-ember-flame sm:text-lg">
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 rounded-xs bg-ember/70" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
