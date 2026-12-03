require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const { Project } = require('../models/Project');
const { Enquiry } = require('../models/Enquiry');

const SAMPLE_PROJECTS = [
  {
    title: 'Aurelia Estates — Luxury Real Estate Portal',
    slug: 'aurelia-estates-luxury-real-estate',
    industry: 'REAL_ESTATE',
    summary:
      'High-conversion architectural showcase and interactive floor-plan explorer for a boutique luxury developer.',
    problem:
      'Prospective buyers struggled with slow PDF brochures and static image galleries that failed to convey the architectural depth of high-ticket villas.',
    solution:
      'Engineered an ultra-fast Next.js portal with interactive neighborhood maps, unit availability filtering, instant WhatsApp & private-viewing booking, and smooth scroll storytelling.',
    result:
      '3.4x increase in qualified site-visit bookings within 60 days and sub-0.9s page loads across mobile networks.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      publicId: 'sample/aurelia-cover',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        publicId: 'sample/aurelia-1',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        publicId: 'sample/aurelia-2',
      },
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'MongoDB'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Aurelia Estates (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
    order: 1,
  },
  {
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
      publicId: 'sample/roast-cover',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
        publicId: 'sample/roast-1',
      },
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Express', 'Razorpay', 'PostgreSQL'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Roast & Ember (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
    order: 2,
  },
  {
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
      publicId: 'sample/kora-cover',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80',
        publicId: 'sample/kora-1',
      },
    ],
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Node.js', 'Stripe', 'Redis'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Kora Loom (Sample)',
    year: 2025,
    featured: true,
    isPublished: true,
    isSample: true,
    order: 3,
  },
  {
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
      publicId: 'sample/pulsegrid-cover',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        publicId: 'sample/pulsegrid-1',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'WebSockets'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'PulseGrid Systems (Sample)',
    year: 2026,
    featured: true,
    isPublished: true,
    isSample: true,
    order: 4,
  },
  {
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
      publicId: 'sample/vitalis-cover',
    },
    gallery: [],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Vitalis Clinics (Sample)',
    year: 2025,
    featured: false,
    isPublished: true,
    isSample: true,
    order: 5,
  },
  {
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
      publicId: 'sample/verve-cover',
    },
    gallery: [],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Stripe'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'Verve Botanics (Sample)',
    year: 2024,
    featured: false,
    isPublished: true,
    isSample: true,
    order: 6,
  },
  {
    title: 'The Angaar Batch — Interactive Cohort Platform',
    slug: 'the-angaar-batch-cohort-platform',
    industry: 'OTHER',
    summary:
      'Community-driven engineering cohort portal featuring live project showcases, syllabus tracking, and mentorship.',
    problem:
      'Students needed a unified home to track weekly engineering sprints, submit builds, and showcase live portfolios.',
    solution:
      'Designed a high-energy platform celebrating builder culture with project leaderboards, sprint trackers, and mentor feedback.',
    result:
      'Powered 1,000+ student builders shipping production-grade full-stack applications.',
    coverImage: {
      url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80',
      publicId: 'sample/angaar-batch-cover',
    },
    gallery: [],
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://theangaarlabs.com',
    clientName: 'The Angaar Batch',
    year: 2024,
    featured: false,
    isPublished: true,
    isSample: false,
    order: 7,
  },
];

const SAMPLE_ENQUIRIES = [
  {
    name: 'Rahul Mehta',
    email: 'rahul@cafedelight.in',
    company: 'Cafe Delight (Sample)',
    budget: '₹50k – ₹1L',
    service: 'Website + Ordering',
    message: 'Looking for a bold website with table reservations and direct takeaway ordering for our new flagship cafe.',
    status: 'NEW',
  },
  {
    name: 'Ananya Verma',
    email: 'ananya@urbancrest.io',
    company: 'UrbanCrest Realty (Sample)',
    budget: '₹1L – ₹3L',
    service: 'Web App / Portal',
    message: 'We need an interactive property showcase with lead capture CRM integration for 3 upcoming residential towers.',
    status: 'READ',
  },
];

async function seed() {
  try {
    await connectDB();

    const adminEmail = 'admin@demo.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash('Admin@123', 10);
      await User.create({
        name: 'Angaar Admin',
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
      });
      console.log('Seeded admin user: admin@demo.com / Admin@123');
    } else {
      console.log('Admin user already exists');
    }

    for (const proj of SAMPLE_PROJECTS) {
      await Project.findOneAndUpdate(
        { slug: proj.slug },
        { $set: proj },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded ${SAMPLE_PROJECTS.length} portfolio projects`);

    const enquiryCount = await Enquiry.countDocuments();
    if (enquiryCount === 0) {
      await Enquiry.insertMany(SAMPLE_ENQUIRIES);
      console.log(`Seeded ${SAMPLE_ENQUIRIES.length} sample enquiries`);
    }

    await mongoose.disconnect();
    console.log('Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
