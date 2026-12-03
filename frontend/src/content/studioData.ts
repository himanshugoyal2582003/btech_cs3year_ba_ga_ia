import type { Project } from '@/lib/types';

export const STUDIO_INFO = {
  name: 'The Angaar Labs',
  tagline: 'Websites & Digital Products Forged in Fire.',
  email: 'hello@theangaarlabs.com',
  location: 'Mathura, Uttar Pradesh, India · Serving India, Israel & USA',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    twitter: 'https://x.com',
  },
};

export const SERVICES = [
  {
    id: 'web-design',
    title: 'Web Design & UI Systems',
    shortDesc: 'Editorial interfaces, bespoke design tokens, and 60fps motion that make visitors stop and stare.',
    icon: 'Palette',
    deliverables: ['Design System & Tokens', 'Figma Interactive Prototypes', 'Motion & Micro-interactions', 'Mobile-First Responsive UI'],
    timeline: '2–3 weeks',
  },
  {
    id: 'web-dev',
    title: 'Full-Stack Web Development',
    shortDesc: 'Production-grade Next.js, React, and Node.js applications engineered for speed, SEO, and scale.',
    icon: 'Code2',
    deliverables: ['Next.js App Router & SSR', 'REST / GraphQL APIs', 'MongoDB / PostgreSQL', 'Core Web Vitals ≥ 90'],
    timeline: '3–6 weeks',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce & D2C Stores',
    shortDesc: 'High-converting online storefronts built for capsule drops, direct ordering, and zero lag.',
    icon: 'ShoppingBag',
    deliverables: ['Custom Storefront UI', 'Cart & Checkout Flows', 'Razorpay / Stripe Payments', 'Inventory & Order Admin'],
    timeline: '4–6 weeks',
  },
  {
    id: 'crm-dashboards',
    title: 'CRMs, Portals & SaaS',
    shortDesc: 'Internal tools, multi-tenant dashboards, booking engines, and custom workflow automation.',
    icon: 'LayoutDashboard',
    deliverables: ['Role-Based Access Control', 'Real-Time Analytics', 'Automated Notifications', 'Audit & Export Pipelines'],
    timeline: '5–8 weeks',
  },
  {
    id: 'branding',
    title: 'Brand Identity & Launch',
    shortDesc: 'Distinctive visual identities, art direction, and launch campaigns that separate you from templates.',
    icon: 'Flame',
    deliverables: ['Logo & Brand Guidelines', 'Typography & Color Systems', 'Social & Launch Assets', 'Copywriting Direction'],
    timeline: '2 weeks',
  },
  {
    id: 'maintenance',
    title: 'Retainer & Growth Support',
    shortDesc: 'Every build includes 3 months of post-launch care, plus ongoing sprints as your product evolves.',
    icon: 'ShieldCheck',
    deliverables: ['3 Months Post-Launch Care', 'Uptime & Security Audits', 'Feature Sprints', 'Performance Monitoring'],
    timeline: 'Ongoing',
  },
];

export const INDUSTRIES = [
  {
    key: 'REAL_ESTATE',
    name: 'Real Estate',
    line: 'Interactive property portals, floor-plan explorers & high-intent lead capture.',
    icon: 'Building2',
  },
  {
    key: 'CAFE',
    name: 'Cafes & Restaurants',
    line: 'Commission-free direct ordering, tactile digital menus & table reservations.',
    icon: 'Coffee',
  },
  {
    key: 'CLOTHING',
    name: 'Clothing & Streetwear',
    line: 'Editorial lookbooks engineered to survive viral capsule drops.',
    icon: 'Shirt',
  },
  {
    key: 'HEALTHCARE',
    name: 'Healthcare & Clinics',
    line: 'Accessible patient portals, doctor calendars & telehealth workflows.',
    icon: 'HeartPulse',
  },
  {
    key: 'CRM',
    name: 'CRMs & B2B SaaS',
    line: 'Keyboard-first operational suites, pipelines & executive dashboards.',
    icon: 'Cpu',
  },
  {
    key: 'ECOMMERCE',
    name: 'E-commerce & D2C',
    line: 'Guided product discovery, bundle builders & lightning checkouts.',
    icon: 'ShoppingCart',
  },
];

export const STATS = [
  { value: 45, suffix: '+', label: 'Products Shipped' },
  { value: 7, suffix: '+', label: 'Industries Transformed' },
  { value: 3, suffix: ' Mo', label: 'Post-Launch Support' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
];

export const DIFFERENTIATORS = [
  {
    title: 'Fixed Scope, Zero Surprises',
    desc: 'Every deliverable, timeline, and rupee is agreed upon in writing before a single line of code is written.',
  },
  {
    title: 'Motion That Converts',
    desc: 'We never animate for vanity. Every scroll reveal and hover state guides the visitor toward action at 60fps.',
  },
  {
    title: 'Built From Scratch, Never Cloned',
    desc: 'No recycled Bootstrap templates. Your brand gets a custom design system and clean, maintainable codebase.',
  },
  {
    title: '3 Months Post-Launch Care',
    desc: 'We stay in the trenches with you after launch day—tuning performance, squashing edge cases, and iterating.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We dissect your business model, audience, and competitors to lock a sharp scope and fixed proposal.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'We craft the visual language, typography, and interactive prototype—iterating until the craft feels undeniable.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Clean Next.js frontend + hardened backend APIs, database schemas, and 60fps motion wired together.',
  },
  {
    step: '04',
    title: 'Launch',
    desc: 'Lighthouse audits, SEO setup, production deployment, and 3 months of dedicated post-launch support.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Naman Sharma',
    role: 'Co-Founder · Strategy & Client Relations',
    bio: 'Leads discovery calls, product positioning, transparent pricing, and long-term client partnerships across India, Israel, and the USA.',
    badge: 'Strategy',
  },
  {
    name: 'Divyanshu Khandelwal (DK)',
    role: 'Co-Founder · Design & Engineering Lead',
    bio: 'Architects the studio’s visual systems, motion language, and full-stack engineering standards—ensuring every shippable build feels world-class.',
    badge: 'Engineering',
  },
  {
    name: 'The Core Guild',
    role: 'UI/UX Designers & Full-Stack Builders',
    bio: 'A tight-knit collective born out of The Angaar Batch—combining fresh creative hunger with battle-tested production discipline.',
    badge: 'Studio Guild',
  },
];

export const STORY_MILESTONES = [
  {
    year: '2022',
    title: 'The Spark — The Angaar Batch',
    desc: 'Naman Sharma and Divyanshu Khandelwal started The Angaar Batch as a grassroots engineering movement in Mathura, mentoring builders to ship real software instead of toy tutorials.',
  },
  {
    year: '2023',
    title: 'From Classroom to Production',
    desc: 'Local businesses, cafes, and founders began asking the community to build their actual websites and internal tools. The demand outgrew side-projects.',
  },
  {
    year: '2024',
    title: 'The Angaar Labs Is Born',
    desc: 'We formalized into a dedicated web & digital product studio—bringing fixed-scope clarity, fiery visual craft, and modern full-stack engineering to 7+ industries.',
  },
  {
    year: '2026 & Beyond',
    title: 'Global Craft From Mathura',
    desc: 'Serving ambitious founders across India, Israel, and the USA—proving that world-class design and engineering can come from anywhere.',
  },
];

export const SAMPLE_TESTIMONIAL = {
  quote:
    'The Angaar Labs didn’t just build us a website—they rebuilt how customers perceive our entire brand. Our direct bookings tripled in two months, and the motion feels effortless on every phone.',
  author: 'Rohan Malhotra',
  role: 'Founder, Aurelia Estates',
  label: 'Sample Client Review',
};

export const MARQUEE_ITEMS = [
  'Real Estate Portals',
  'Artisan Cafes',
  'Streetwear D2C',
  'Healthcare Platforms',
  'Custom CRMs',
  'SaaS Dashboards',
  'E-commerce Drops',
  'Brand Systems',
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    _id: 'sample-1',
    title: 'Aurelia Estates — Luxury Real Estate Portal',
    slug: 'aurelia-estates-luxury-real-estate',
    industry: 'REAL_ESTATE',
    summary:
      'High-conversion architectural showcase and interactive floor-plan explorer for a boutique luxury developer.',
    problem:
      'Prospective buyers struggled with slow PDF brochures and static image galleries that failed to convey the architectural depth of high-ticket villas.',
    solution:
      'Engineered an ultra-fast Next.js portal with interactive neighborhood maps, unit availability filtering, instant viewing booking, and smooth scroll storytelling.',
    result:
      '3.4x increase in qualified site-visit bookings within 60 days and sub-0.9s page loads across mobile networks.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
      { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'MongoDB'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Aurelia Estates (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-2',
    title: 'Roast & Ember — Artisan Cafe & Direct Ordering',
    slug: 'roast-and-ember-artisan-cafe',
    industry: 'CAFE',
    summary:
      'Editorial brand website paired with a commission-free table reservation and express pickup ordering flow.',
    problem:
      'Third-party delivery apps were taking 28% in commissions while offering zero brand identity or repeat-customer retention.',
    solution:
      'Built a warm, tactile digital menu with custom brew-strength modifiers, instant table booking, and a streamlined 3-tap checkout experience.',
    result:
      '42% of repeat orders shifted to direct web ordering in the first quarter, saving significant aggregator fees.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80',
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80' },
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Express', 'Razorpay', 'PostgreSQL'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Roast & Ember (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-3',
    title: 'Kora Loom — Streetwear & D2C Drop Storefront',
    slug: 'kora-loom-streetwear-ecommerce',
    industry: 'CLOTHING',
    summary:
      'High-energy lookbook storefront engineered to survive viral limited-edition capsule drops without lag.',
    problem:
      'Previous template store crashed during capsule launches and suffered from a 68% mobile cart abandonment rate.',
    solution:
      'Designed an editorial lookbook with instant size-guide overlays, slide-out cart drawer, live drop countdowns, and edge-cached product pages.',
    result:
      'Sold out 1,200-unit capsule drop in 14 minutes with 99.98% uptime and a 2.1x lift in mobile conversion.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Node.js', 'Stripe', 'Redis'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Kora Loom (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-4',
    title: 'PulseGrid CRM — Multi-Tenant Operations Suite',
    slug: 'pulsegrid-crm-operations-suite',
    industry: 'CRM',
    summary:
      'Real-time sales pipeline, automated follow-up workflows, and executive analytics dashboard for B2B teams.',
    problem:
      'Growing sales teams were juggling spreadsheets, fragmented email threads, and bloated legacy CRMs that reps refused to update.',
    solution:
      'Crafted a keyboard-first dark-mode CRM with drag-and-drop deal stages, role-based permissions, and instant revenue forecasting.',
    result:
      'Adopted by 45+ internal reps in week one, cutting weekly pipeline reporting time from 6 hours to 12 minutes.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'WebSockets'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'PulseGrid Systems (Sample)',
    year: 2026,
    featured: true,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-5',
    title: 'Vitalis Care — Patient Booking & Telehealth Hub',
    slug: 'vitalis-care-healthcare-platform',
    industry: 'HEALTHCARE',
    summary:
      'Accessible, calming clinic portal with doctor discovery, slot booking, and digital prescription vault.',
    problem:
      'Patients faced confusing phone-only appointment scheduling and zero visibility into specialist availability.',
    solution:
      'Built an WCAG-compliant healthcare web app with real-time doctor calendars, automated SMS reminders, and clear specialty guides.',
    result:
      'Reduced front-desk scheduling calls by 54% and boosted online appointment completions by 3.1x.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80',
    },
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Vitalis Clinics (Sample)',
    year: 2025,
    featured: false,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-6',
    title: 'Verve Botanics — D2C Skincare Commerce',
    slug: 'verve-botanics-d2c-ecommerce',
    industry: 'ECOMMERCE',
    summary:
      'Interactive skin-quiz storefront with personalized bundle builder and subscription replenishment.',
    problem:
      'Customers were overwhelmed by 40+ SKUs and needed guided product matching before committing to a purchase.',
    solution:
      'Created a 60-second routine quiz feeding a dynamic bundle cart with ingredient transparency cards and one-click refills.',
    result:
      'Average order value rose by 38% and subscription opt-ins reached 29% of first-time buyers.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1400&q=80',
    },
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Stripe'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Verve Botanics (Sample)',
    year: 2024,
    featured: false,
    isPublished: true,
    isSample: true,
  },
  {
    _id: 'sample-7',
    title: 'The Angaar Batch — Interactive Cohort Platform',
    slug: 'the-angaar-batch-cohort-platform',
    industry: 'OTHER',
    summary:
      'Community-driven engineering cohort portal featuring live project showcases, syllabus tracking, and mentorship.',
    problem:
      'Students needed a unified home to track weekly engineering sprints, submit builds, and showcase live portfolios.',
    solution:
      'Designed a high-energy platform celebrating builder culture with project leaderboards, sprint trackers, and mentor feedback.',
    result: 'Powered 1,000+ student builders shipping production-grade full-stack applications.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80',
    },
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'The Angaar Batch',
    year: 2024,
    featured: false,
    isPublished: true,
    isSample: false,
  },
];
