'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUp, ArrowUpRight, CheckCircle2, Flame, Loader2 } from 'lucide-react';
import { AngaarLogo } from '@/components/ui/AngaarLogo';
import { STUDIO_INFO } from '@/content/studioData';
import { subscribeNewsletter } from '@/lib/api';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setFeedback('');
    try {
      const res = await subscribeNewsletter(email.trim());
      setStatus('success');
      setFeedback(res.message || 'Subscribed!');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <AngaarLogo size="lg" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ash">
              {STUDIO_INFO.tagline} We partner with ambitious founders across India, Israel, and
              the USA to design and engineer flagship web experiences.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-md">
              <label htmlFor="newsletter-email" className="block text-xs font-semibold uppercase tracking-wider text-ash">
                Ember Dispatch (Newsletter)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ember px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ember-flame disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Join
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
              {status === 'success' && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {feedback}
                </p>
              )}
              {status === 'error' && (
                <p className="mt-2 text-xs text-rose-400">{feedback}</p>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ash">
                <li><Link href="/" className="hover:text-ember-flame transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-ember-flame transition-colors">About Us</Link></li>
                <li><Link href="/story" className="hover:text-ember-flame transition-colors">Our Story</Link></li>
                <li><Link href="/work" className="hover:text-ember-flame transition-colors">Our Work</Link></li>
                <li><Link href="/contact" className="hover:text-ember-flame transition-colors">Contact</Link></li>
                <li><Link href="/admin" className="hover:text-ember-flame transition-colors">Admin CMS</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ash">
                <li><Link href="/services" className="hover:text-ember-flame transition-colors">Web Design</Link></li>
                <li><Link href="/services" className="hover:text-ember-flame transition-colors">Web Development</Link></li>
                <li><Link href="/services" className="hover:text-ember-flame transition-colors">E-commerce</Link></li>
                <li><Link href="/services" className="hover:text-ember-flame transition-colors">CRMs & SaaS</Link></li>
                <li><Link href="/services" className="hover:text-ember-flame transition-colors">Brand Systems</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ash">
                <li>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-ember-flame transition-colors">
                    {STUDIO_INFO.email}
                  </a>
                </li>
                <li>
                  <a href={STUDIO_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-ember-flame transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={STUDIO_INFO.socials.github} target="_blank" rel="noreferrer" className="hover:text-ember-flame transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={STUDIO_INFO.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-ember-flame transition-colors">
                    Instagram
                  </a>
                </li>
                <li className="pt-1 text-xs text-ash/80">Mathura, UP, India</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-ash">
            <Flame className="h-3.5 w-3.5 text-ember" />
            <span>Made with fire by <strong className="text-ink">The Angaar Labs</strong> · © {new Date().getFullYear()}</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-base px-4 py-1.5 text-xs font-medium text-ash transition-colors hover:border-ember/50 hover:text-ink"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
