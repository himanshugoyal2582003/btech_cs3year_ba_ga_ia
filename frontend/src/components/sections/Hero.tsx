'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ContactFormClient } from '@/components/contact/ContactFormClient';

function EmberPlanet() {
  return (
    <div className="hero-planet" aria-hidden="true">
      <div className="hero-planet-glow" />
      <svg className="hero-orbits" viewBox="0 0 560 500" fill="none">
        <ellipse cx="280" cy="252" rx="222" ry="43" transform="rotate(7 280 252)" />
        <ellipse cx="280" cy="252" rx="84" ry="216" transform="rotate(8 280 252)" />
        <path d="M75 255c68-27 111-39 156-40 34-1 60 11 59 25-1 15-45 28-70 42-37 21-31 43 5 49 42 7 95-9 170-29" />
        <circle cx="95" cy="226" r="2.5" />
        <circle cx="424" cy="346" r="2" />
      </svg>
      <div className="hero-planet-sphere">
        <span className="hero-planet-ridge" />
        <span className="hero-planet-ridge hero-planet-ridge-two" />
        <span className="hero-planet-shade" />
        <span className="hero-planet-lines" />
      </div>
      <span className="hero-planet-caption">OUR DIGITAL CORE / 001</span>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero-stage" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />
      <EmberPlanet />

      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero-eyebrow"><span /> Independent creative studio · India / worldwide</p>
        <h1 id="hero-title">We build<br />digital <em>fire.</em></h1>
        <p className="hero-description">Strategy, design and technology for brands ready to burn<br className="hidden sm:block" /> brighter than the rest.</p>
        <div className="hero-actions">
          <Link href="/work" className="hero-primary">Explore our work <ArrowRight size={15} /></Link>
          <Link href="/services" className="hero-secondary">What we do <ArrowUpRight size={14} /></Link>
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mt-10 w-full max-w-xl px-4 sm:px-0 lg:ml-auto lg:mr-12 lg:mt-0 lg:max-w-md"
      >
        <ContactFormClient compact />
      </motion.div>

      <div className="hero-footer" aria-hidden="true">
        <span>Scroll to discover <i /></span>
        <ArrowDown size={13} className="hero-scroll-arrow" />
        <span>Crafted with intent</span>
      </div>
    </section>
  );
}
