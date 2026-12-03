import { Quote } from 'lucide-react';
import { Reveal } from './Reveal';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  label?: string;
}

export function TestimonialCard({ quote, author, role, label }: TestimonialCardProps) {
  const initials = author
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <Reveal className="text-center">
      {label && (
        <span className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-ember-flame">
          {label}
        </span>
      )}
      <Quote className="mx-auto mt-6 h-10 w-10 text-ember/60" />
      <blockquote className="mt-6 font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
        “{quote}”
      </blockquote>
      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-gradient font-display text-sm font-bold text-white">
          {initials}
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold text-ink">{author}</p>
          <p className="text-xs text-ash">{role}</p>
        </div>
      </div>
    </Reveal>
  );
}
