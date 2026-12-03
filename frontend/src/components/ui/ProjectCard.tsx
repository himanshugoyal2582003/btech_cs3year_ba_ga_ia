'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRY_LABELS, type Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/50 hover:shadow-ember"
    >
      <Link href={`/work/${project.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
          <Image
            src={project.coverImage.url}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/20 to-transparent opacity-80" />

          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-ember/40 bg-base/80 px-3 py-1 text-xs font-semibold text-ember-flame backdrop-blur-md">
              {INDUSTRY_LABELS[project.industry] || project.industry}
            </span>
            {project.isSample && (
              <span className="rounded-full border border-white/15 bg-base/75 px-2.5 py-1 text-[11px] font-medium text-ash backdrop-blur-md">
                Sample Case Study
              </span>
            )}
          </div>

          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-base/80 text-ink backdrop-blur-md transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-ash">
              <span>{project.clientName || 'Studio Build'}</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-ember-flame sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ash">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-surface-elevated px-2.5 py-1 text-xs font-medium text-ash"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
