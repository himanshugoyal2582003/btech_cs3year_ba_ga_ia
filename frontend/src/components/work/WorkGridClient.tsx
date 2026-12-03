'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Sparkles } from 'lucide-react';
import { INDUSTRY_LABELS, type Industry, type Project } from '@/lib/types';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { cn } from '@/lib/cn';

const FILTER_OPTIONS: Array<{ key: Industry | 'ALL'; label: string }> = [
  { key: 'ALL', label: 'All Industries' },
  { key: 'REAL_ESTATE', label: INDUSTRY_LABELS.REAL_ESTATE },
  { key: 'CAFE', label: INDUSTRY_LABELS.CAFE },
  { key: 'CLOTHING', label: INDUSTRY_LABELS.CLOTHING },
  { key: 'HEALTHCARE', label: INDUSTRY_LABELS.HEALTHCARE },
  { key: 'CRM', label: INDUSTRY_LABELS.CRM },
  { key: 'ECOMMERCE', label: INDUSTRY_LABELS.ECOMMERCE },
  { key: 'OTHER', label: INDUSTRY_LABELS.OTHER },
];

export function WorkGridClient({
  initialProjects,
  initialIndustry = 'ALL',
}: {
  initialProjects: Project[];
  initialIndustry?: Industry | 'ALL';
}) {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | 'ALL'>(initialIndustry);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return initialProjects.filter((p) => {
      const matchIndustry = selectedIndustry === 'ALL' || p.industry === selectedIndustry;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchIndustry && matchSearch;
    });
  }, [initialProjects, selectedIndustry, search]);

  return (
    <div className="mt-12">
      {/* Filter Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by industry">
          {FILTER_OPTIONS.map((opt) => {
            const active = selectedIndustry === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndustry(opt.key)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember',
                  active
                    ? 'border-ember bg-ember text-white shadow-ember'
                    : 'border-border bg-surface text-ash hover:border-ember/40 hover:text-ink'
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or tech..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-border bg-surface/60 p-12 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-ember" />
          <h3 className="mt-4 font-display text-xl font-bold text-ink">No matching case studies</h3>
          <p className="mt-2 text-sm text-ash">
            Try clearing your search query or switching to All Industries.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedIndustry('ALL');
              setSearch('');
            }}
            className="mt-6 rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-white hover:bg-ember-flame"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project._id || project.slug} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
