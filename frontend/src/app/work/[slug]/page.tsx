import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { fetchProjectBySlug } from '@/lib/api';
import { INDUSTRY_LABELS } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { CtaBand } from '@/components/sections/HomeSections';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: 'Case Study Not Found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-28">
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-ash transition-colors hover:text-ember-flame"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all work
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-ember/35 bg-ember/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ember-flame">
              {INDUSTRY_LABELS[project.industry] || project.industry}
            </span>
            <span className="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-ash">
              {project.year}
            </span>
            {project.isSample && (
              <span className="rounded-full border border-white/15 bg-surface px-3.5 py-1 text-xs font-medium text-ash">
                Sample Case Study
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ash">{project.summary}</p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-ash">Client</p>
              <p className="mt-1 font-display text-base font-semibold text-ink">
                {project.clientName || 'Studio Build'}
              </p>
            </div>
            {project.liveUrl && (
              <Button href={project.liveUrl} external variant="secondary" size="sm">
                Visit Live Site
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Hero Image */}
          <Reveal className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.coverImage.url}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Problem & Solution */}
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-border bg-surface p-7">
              <span className="text-xs font-bold uppercase tracking-widest text-ember">
                01 · The Problem
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">What was broken</h2>
              <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
                {project.problem}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-border bg-surface p-7">
              <span className="text-xs font-bold uppercase tracking-widest text-ember-flame">
                02 · The Solution
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">What we engineered</h2>
              <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
                {project.solution}
              </p>
            </Reveal>
          </div>

          {/* Measurable Result */}
          <Reveal className="mt-8 rounded-2xl border border-ember/40 bg-gradient-to-br from-surface to-ember-glow/25 p-8">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-ember-flame" />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-ember-flame">
                  03 · Measurable Impact
                </span>
                <p className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">
                  {project.result}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Tech Stack */}
          <Reveal className="mt-10">
            <h3 className="font-display text-lg font-bold text-ink">Tech Stack</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Gallery if present */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((img, i) => (
                <Reveal
                  key={img.url + i}
                  delay={i * 0.08}
                  className="overflow-hidden rounded-2xl border border-border bg-surface"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={img.url}
                      alt={`${project.title} preview ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Next Project Link */}
          {project.nextProject && (
            <Reveal className="mt-16">
              <Link
                href={`/work/${project.nextProject.slug}`}
                className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-7 transition-all hover:border-ember/50 hover:shadow-ember"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-ember-flame">
                    Next Case Study
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-ink group-hover:text-ember-flame sm:text-2xl">
                    {project.nextProject.title}
                  </h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-base text-ink transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-white">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            </Reveal>
          )}
        </div>
      </article>

      <CtaBand />
    </div>
  );
}
