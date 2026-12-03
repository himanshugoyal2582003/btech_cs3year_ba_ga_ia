import type { Metadata } from 'next';
import { Flame, HeartHandshake, Layers, Sparkles, Zap } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TEAM_MEMBERS, STATS } from '@/content/studioData';
import { StatCounter } from '@/components/ui/StatCounter';
import { CtaBand } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet The Angaar Labs — a web and digital product studio born from The Angaar Batch in Mathura, India.',
};

const VALUES = [
  {
    icon: Flame,
    title: 'Craft Over Shortcuts',
    desc: 'We never ship generic templates. Every layout, type scale, and interaction is built with intent.',
  },
  {
    icon: HeartHandshake,
    title: 'Radical Transparency',
    desc: 'Fixed scopes, written milestones, and honest engineering advice—before you spend a single rupee.',
  },
  {
    icon: Zap,
    title: 'Speed With Substance',
    desc: '60fps motion and sub-second page loads are non-negotiable. Performance is part of the visual design.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Ownership',
    desc: 'From Figma tokens to hardened Node.js APIs and MongoDB schemas, one team owns the entire stack.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About The Studio"
            title="A product studio forged in builder culture."
            subtitle="The Angaar Labs evolved from The Angaar Batch—a grassroots coding movement in Mathura, India. Today we design and ship flagship websites, D2C storefronts, and custom software for ambitious businesses worldwide."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Mission & Values"
            title="How we think about software."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {VALUES.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-base/80 p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember/15 text-ember-flame">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Guild"
            title="The people behind the embers."
            subtitle="Small enough to care deeply about every detail. Experienced enough to ship complex platforms."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-ember/40">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember-gradient font-display text-base font-bold text-white">
                        {member.name
                          .split(' ')
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                      <span className="rounded-full border border-ember/30 bg-ember/10 px-3 py-1 text-xs font-semibold text-ember-flame">
                        {member.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-ink">{member.name}</h3>
                    <p className="mt-1 text-xs font-medium text-ember-flame">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ash">{member.bio}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs text-ash/80">
                    <Sparkles className="h-3.5 w-3.5 text-ember" />
                    <span>Mathura · Remote Global</span>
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
