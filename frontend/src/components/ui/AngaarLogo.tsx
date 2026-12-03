'use client';

import { cn } from '@/lib/cn';

interface AngaarLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AngaarLogo({ className, showWordmark = true, size = 'md' }: AngaarLogoProps) {
  const iconSizes = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-12 w-12' };

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn(iconSizes[size], 'shrink-0')} aria-hidden="true">
        <path d="M2 28 10.2 8.5c.7-1.7 2.1-2.7 3.5-2.7h2.1L7.7 28H2Z" fill="#FF5427" />
        <path d="m11 28 8.1-19.5c.7-1.7 2.1-2.7 3.6-2.7h2L16.7 28H11Z" fill="#FF5427" />
        <path d="m20 28 7.1-17.1 2.9 1.2L24.9 28H20Z" fill="#FF5427" />
      </svg>
      {showWordmark && (
        <span className="flex flex-col font-sans text-[9px] font-semibold leading-[1.1] tracking-[.11em] text-[#f0eee9]">
          ANGAAR <span className="mt-0.5 text-[6px] font-medium tracking-[.32em] text-[#aaa49d]">LABS</span>
        </span>
      )}
    </span>
  );
}
