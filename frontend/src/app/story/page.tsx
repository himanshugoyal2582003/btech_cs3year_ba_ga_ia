import type { Metadata } from 'next';
import { Flame } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { STORY_MILESTONES } from '@/content/studioData';
import { CtaBand } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'From The Angaar Batch grassroots coding community to The Angaar Labs—our journey and vision.',
};

export default function StoryPage() {
  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Story"
            title="Born from a classroom spark. Built for the world."
            subtitle="“Angaar” means ember—the persistent heat that keeps burning long after the initial flash. Here is how our studio came to life."
          />

          <div className="relative mt-16 space-y-10 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-ember before:via-ember/40 before:to-transparent sm:before:left-8">
            {STORY_MILESTONES.map((item, idx) => (
              <Reveal key={item.year} delay={idx * 0.08}>
                <div className="relative pl-14 sm:pl-20">
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-ember/50 bg-surface text-ember-flame shadow-ember sm:left-3">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-ember/40">
                    <span className="inline-block rounded-full bg-ember/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-ember-flame">
                      {item.year}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ash sm:text-base">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
