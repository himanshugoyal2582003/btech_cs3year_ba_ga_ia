import type { Metadata } from 'next';
import { Clock, Mail, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactFormClient } from '@/components/contact/ContactFormClient';
import { STUDIO_INFO } from '@/content/studioData';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with The Angaar Labs. Share your brief and get a fixed-scope proposal within 24 hours.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="pt-28 pb-24">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Start a Project"
            title="Let’s build something worth staring at."
            subtitle="Fill out the brief below or reach out directly. We reply within 24 hours."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactFormClient defaultService={sp.service || ''} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-border bg-surface p-7">
                <Mail className="h-5 w-5 text-ember-flame" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">Direct Email</h3>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="mt-1.5 block text-sm text-ash hover:text-ember-flame transition-colors"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-7">
                <MapPin className="h-5 w-5 text-ember-flame" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">Studio Base</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ash">
                  {STUDIO_INFO.location}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-7">
                <Clock className="h-5 w-5 text-ember-flame" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">Response Time</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ash">
                  Under 24 hours on business days. Fixed scope & timeline included in our first
                  follow-up.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
