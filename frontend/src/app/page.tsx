import { Hero } from '@/components/sections/Hero';
import {
  CtaBand,
  FeaturedWorkSection,
  IndustriesSection,
  ProcessSection,
  ServicesPreview,
  TestimonialSection,
  WhyUsSection,
} from '@/components/sections/HomeSections';
import { Marquee } from '@/components/ui/Marquee';
import { MARQUEE_ITEMS } from '@/content/studioData';
import { fetchProjects } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { items: featuredProjects } = await fetchProjects({ featured: true, limit: 4 });

  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <ServicesPreview />
      <IndustriesSection />
      <FeaturedWorkSection projects={featuredProjects} />
      <WhyUsSection />
      <ProcessSection />
      <TestimonialSection />
      <CtaBand />
    </>
  );
}
