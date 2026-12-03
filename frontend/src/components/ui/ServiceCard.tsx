import Link from 'next/link';
import { ArrowUpRight, Flame } from 'lucide-react';
import { Reveal } from './Reveal';

interface ServiceCardProps {
  title: string;
  description: string;
  timeline: string;
  icon?: React.ComponentType<{ className?: string }>;
  href?: string;
  index?: number;
}

export function ServiceCard({
  title,
  description,
  timeline,
  icon: Icon = Flame,
  href = '/services',
  index = 0,
}: ServiceCardProps) {
  return (
    <Reveal delay={index * 0.06}>
      <Link
        href={href}
        className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ember/50 hover:shadow-ember"
      >
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ember/30 bg-ember/10 text-ember-flame transition-colors group-hover:bg-ember group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="mt-6 font-display text-xl font-bold text-ink transition-colors group-hover:text-ember-flame">
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ash">{description}</p>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-ash">
          <span>Typical sprint: {timeline}</span>
          <ArrowUpRight className="h-4 w-4 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </Reveal>
  );
}
