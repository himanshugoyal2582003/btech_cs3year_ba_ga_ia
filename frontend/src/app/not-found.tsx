import { Flame, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center px-4 text-center pt-20">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ember/40 bg-ember/15 text-ember-flame shadow-ember">
        <Flame className="h-8 w-8" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-ember-flame">
        404 · Page Extinguished
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl">
        Nothing burning here.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ash sm:text-base">
        The page you’re looking for moved or doesn’t exist. Head back to the studio home or explore
        our case studies.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <Button href="/work" variant="secondary">
          View Our Work
        </Button>
      </div>
    </div>
  );
}
