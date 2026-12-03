import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WorkGridClient } from '@/components/work/WorkGridClient';
import { fetchProjects } from '@/lib/api';
import { INDUSTRY_LABELS, type Industry } from '@/lib/types';
import { CtaBand } from '@/components/sections/HomeSections';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Explore case studies across Real Estate, Cafes, Clothing, Healthcare, CRMs, and E-commerce built by The Angaar Labs.',
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ industry?: string }>;
}) {
  const sp = await searchParams;
  const rawInd = sp.industry?.toUpperCase() as Industry | undefined;
  const initialIndustry = rawInd && rawInd in INDUSTRY_LABELS ? rawInd : 'ALL';

  const { items: projects } = await fetchProjects({ limit: 50 });

  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio & Case Studies"
            title="Work that earns attention."
            subtitle="Filter by industry to inspect how we solve product, motion, and conversion challenges. Sample case studies are clearly labeled."
          />

          <WorkGridClient initialProjects={projects} initialIndustry={initialIndustry} />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
