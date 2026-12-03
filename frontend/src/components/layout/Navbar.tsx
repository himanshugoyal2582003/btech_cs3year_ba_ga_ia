'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AngaarLogo } from '@/components/ui/AngaarLogo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'Studio' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const html = document.documentElement;
    const nextLight = !isLight;
    setIsLight(nextLight);
    if (nextLight) {
      html.classList.add('light');
    } else {
      html.classList.remove('light');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'border-b border-white/[0.04] bg-[#0b0a09]/90 backdrop-blur-xl py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="The Angaar Labs Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-lg"
          >
            <AngaarLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative rounded-full px-2 py-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember',
                    active ? 'text-[#f3f1ec]' : 'text-[#aaa49d] hover:text-white'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-ember/35 bg-ember/15"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <Button href="/contact" size="sm" variant="secondary" className="rounded-full border-white/25 bg-transparent px-5 text-[10px] font-medium text-[#eeeae4] hover:border-[#ff5427] hover:bg-white/[0.04]">
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5 text-[#ff5427]" />
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/80 text-ash"
            >
              {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-base/98 p-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <AngaarLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'block font-display text-3xl font-bold tracking-tight transition-colors',
                        active ? 'text-ember-flame' : 'text-ink hover:text-ember'
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                href="/admin"
                className="mt-2 font-display text-lg font-medium text-ash hover:text-ink"
              >
                Admin CMS
              </Link>
            </nav>

            <div className="space-y-4 border-t border-border pt-6">
              <Button href="/contact" size="lg" className="w-full">
                Start a project
                <ArrowUpRight className="h-5 w-5" />
              </Button>
              <p className="text-center text-xs text-ash">
                Mathura, India · Serving India, Israel & USA
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
