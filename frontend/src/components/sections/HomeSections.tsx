'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Coffee,
  Cpu,
  Flame,
  HeartPulse,
  LayoutDashboard,
  Palette,
  Quote,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
} from 'lucide-react';
import {
  DIFFERENTIATORS,
  INDUSTRIES,
  PROCESS_STEPS,
  SAMPLE_TESTIMONIAL,
  SERVICES,
  STATS,
} from '@/content/studioData';
import type { Project } from '@/lib/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { StatCounter } from '@/components/ui/StatCounter';
import { Button } from '@/components/ui/Button';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Code2,
  ShoppingBag,
  LayoutDashboard,
  Flame,
  ShieldCheck,
  Building2,
  Coffee,
  Shirt,
  HeartPulse,
  Cpu,
  ShoppingCart,
};

export function ServicesPreview() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Full-spectrum digital craft."
            subtitle="From first wireframe to production deployment—every pixel and endpoint engineered under one roof."
          />
          <Button href="/services" variant="secondary">
            All services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Flame;
            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <Link
                  href="/services"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ember/50 hover:shadow-ember"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ember/30 bg-ember/10 text-ember-flame transition-colors group-hover:bg-ember group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-ink group-hover:text-ember-flame transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ash">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-ash">
                    <span>Typical sprint: {service.timeline}</span>
                    <ArrowUpRight className="h-4 w-4 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="border-y border-border bg-surface/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Built for businesses that move fast."
          subtitle="We tailor every interface to the buyer psychology of your specific industry."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = ICON_MAP[ind.icon] || Flame;
            return (
              <Reveal key={ind.key} delay={idx * 0.05}>
                <Link
                  href={`/work?industry=${ind.key}`}
                  className="group relative flex items-start gap-4 rounded-2xl border border-border bg-base/80 p-6 transition-all duration-300 hover:border-ember/50 hover:bg-surface"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-elevated text-ember-flame transition-colors group-hover:bg-ember group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-ember-flame transition-colors">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ash">{ind.line}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedWorkSection({ projects }: { projects: Project[] }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Selected case studies."
            subtitle="Explore how we solve conversion, speed, and operational bottlenecks across industries."
          />
          <Button href="/work" variant="secondary">
            View all work
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.slice(0, 4).map((project, idx) => (
            <ProjectCard key={project._id || project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUsSection() {
  return (
    <section className="border-y border-border bg-surface/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why The Angaar Labs"
          title="Crafted with discipline. Delivered with heat."
          subtitle="We combine agency-grade visual design with transparent, fixed-scope engineering."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DIFFERENTIATORS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="rounded-2xl border border-border bg-base/80 p-7">
                <span className="text-xs font-bold uppercase tracking-widest text-ember">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="From spark to launch in 4 steps."
          subtitle="A predictable, milestone-driven workflow so you always know what’s shipping next."
          align="center"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-ember-flame">
                  {step.step}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-ash/50 md:block" />
                )}
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ash">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="border-t border-border bg-surface/40 py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-ember-flame">
            {SAMPLE_TESTIMONIAL.label}
          </span>
          <Quote className="mx-auto mt-6 h-10 w-10 text-ember/60" />
          <blockquote className="mt-6 font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
            “{SAMPLE_TESTIMONIAL.quote}”
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-gradient font-display text-sm font-bold text-white">
              RM
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">{SAMPLE_TESTIMONIAL.author}</p>
              <p className="text-xs text-ash">{SAMPLE_TESTIMONIAL.role}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-ember/40 bg-gradient-to-br from-surface via-surface to-ember-glow/40 p-10 text-center shadow-ember sm:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ember/25 blur-[90px]"
          />
          <h2 className="relative font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Ready to build something <span className="text-ember-flame">unignorable?</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-ash sm:text-lg">
            Tell us what you’re building. We’ll reply within 24 hours with a clear scope, timeline,
            and fixed quote.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a project
              <ArrowUpRight className="h-5 w-5" />
            </Button>
            <Button href="/work" variant="secondary" size="lg">
              Browse case studies
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
