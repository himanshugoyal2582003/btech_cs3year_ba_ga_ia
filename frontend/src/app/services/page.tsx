import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Check,
  Code2,
  Flame,
  LayoutDashboard,
  Palette,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { SERVICES } from '@/content/studioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { CtaBand } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Web design, full-stack Next.js development, e-commerce, custom CRMs, branding, and post-launch support.',
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Code2,
  ShoppingBag,
  LayoutDashboard,
  Flame,
  ShieldCheck,
};

export default function ServicesPage() {
  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Everything you need to launch and scale."
            subtitle="Fixed-scope packages with clear deliverables, clean code, and 3 months of post-launch support."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Flame;
              return (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all hover:border-ember/50 hover:shadow-ember">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ember/15 text-ember-flame">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-border bg-base px-3 py-1 text-xs font-medium text-ash">
                          {service.timeline}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ash">
                        {service.shortDesc}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-ink/90">
                            <Check className="h-4 w-4 shrink-0 text-ember" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <Button
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="secondary"
                        className="w-full"
                      >
                        Request this service
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
