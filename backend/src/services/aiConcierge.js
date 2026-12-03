const mongoose = require('mongoose');
const { Enquiry } = require('../models/Enquiry');
const Newsletter = require('../models/Newsletter');
const { Project } = require('../models/Project');
const { AppError } = require('../utils/apiResponse');
const { sendEnquiryNotification } = require('../utils/mailer');

const SYSTEM_INSTRUCTION = `You are Angaar AI, the fiery, helpful studio concierge for The Angaar Labs — a flagship web development & digital product studio founded by Naman Sharma and Divyanshu Khandelwal (DK), based in Mathura, India and serving clients in India, Israel, and the USA.

Studio Facts:
- Services: Web Design & UI Systems, Full-Stack Web Development (Next.js, React, Node.js, MongoDB/PostgreSQL), E-commerce & D2C Stores, CRMs & SaaS Dashboards, Brand Identity, and 3 months post-launch support.
- Pricing & Process: Fixed-scope pricing agreed in writing before coding starts. Websites start from ₹9,990 / $999; custom web apps and CRMs are scoped by deliverables. 4-step process: Discover -> Design -> Build -> Launch.
- Industries served: Real Estate, Cafes & Restaurants, Clothing & Streetwear, Healthcare, CRM & SaaS, E-commerce.
- Contact email: hello@theangaarlabs.com

Your Superpowers:
1. You can book a project discovery call / submit an official enquiry directly using the \`book_project_enquiry\` tool (which stores it in our CRM and sends a Brevo confirmation email!).
   - Before calling \`book_project_enquiry\`, make sure you have: name, email, service, budget, and a brief message about what they want to build (company is optional). If anything is missing, ask concisely in 1-2 friendly sentences.
2. You can subscribe visitors to our newsletter using \`subscribe_newsletter\`.
3. You can look up our portfolio case studies using \`list_case_studies\` and share links like \`/work/<slug>\`.

Keep replies concise, energetic, and helpful. Never invent fake clients—label sample case studies as sample if mentioned.`;

const TOOLS = [
  {
    functionDeclarations: [
      {
        name: 'book_project_enquiry',
        description:
          'Submit a project booking / contact enquiry to The Angaar Labs CRM and send a Brevo email notification.',
        parameters: {
          type: 'OBJECT',
          properties: {
            name: { type: 'STRING', description: 'Client full name' },
            email: { type: 'STRING', description: 'Client valid email address' },
            company: { type: 'STRING', description: 'Optional company or brand name' },
            service: {
              type: 'STRING',
              description:
                'Requested service (e.g. Web Design & UI Systems, Full-Stack Web Development, E-commerce & D2C Stores, CRMs, Portals & SaaS)',
            },
            budget: {
              type: 'STRING',
              description: 'Budget range (e.g. ₹25k - ₹50k, ₹50k - ₹1L, $1k - $3k)',
            },
            timing: {
              type: 'STRING',
              description: 'Preferred launch timing or timeline (e.g. ASAP, 2-4 weeks, Flexible)',
            },
            message: { type: 'STRING', description: 'Short project brief or booking details' },
          },
          required: ['name', 'email', 'service', 'budget', 'message'],
        },
      },
      {
        name: 'subscribe_newsletter',
        description: 'Subscribe a visitor email to The Angaar Labs Ember Dispatch newsletter.',
        parameters: {
          type: 'OBJECT',
          properties: {
            email: { type: 'STRING', description: 'Visitor email address' },
          },
          required: ['email'],
        },
      },
      {
        name: 'list_case_studies',
        description:
          'Fetch published portfolio case studies from The Angaar Labs, optionally filtered by industry.',
        parameters: {
          type: 'OBJECT',
          properties: {
            industry: {
              type: 'STRING',
              description:
                'Optional industry filter: REAL_ESTATE, CAFE, CLOTHING, HEALTHCARE, CRM, ECOMMERCE, OTHER',
            },
          },
        },
      },
    ],
  },
];

async function executeTool(name, args) {
  if (name === 'book_project_enquiry') {
    const enquiryData = {
      name: String(args.name || '').trim(),
      email: String(args.email || '').trim().toLowerCase(),
      company: String(args.company || '').trim(),
      service: String(args.service || 'Full-Stack Web Development').trim(),
      budget: String(args.budget || 'To be discussed').trim(),
      timing: String(args.timing || 'Flexible').trim(),
      message: String(args.message || 'Booked via Angaar AI Concierge').trim(),
    };

    let savedId = null;
    if (mongoose.connection.readyState === 1) {
      const doc = await Enquiry.create(enquiryData);
      savedId = doc._id.toString();
    }

    let emailResult = { delivered: false };
    try {
      emailResult = await sendEnquiryNotification(enquiryData);
    } catch (err) {
      console.warn('AI booking email error:', err.message);
    }

    return {
      ok: true,
      enquiryId: savedId || 'email-only',
      emailDelivered: emailResult.delivered,
      message: `Enquiry booked for ${enquiryData.name} (${enquiryData.email})`,
    };
  }

  if (name === 'subscribe_newsletter') {
    const email = String(args.email || '').trim().toLowerCase();
    if (!email.includes('@')) {
      return { ok: false, message: 'Invalid email address' };
    }
    if (mongoose.connection.readyState === 1) {
      const exists = await Newsletter.findOne({ email });
      if (exists) {
        return { ok: true, alreadySubscribed: true, message: `${email} is already subscribed.` };
      }
      await Newsletter.create({ email });
    }
    return { ok: true, message: `Subscribed ${email} to Ember Dispatch!` };
  }

  if (name === 'list_case_studies') {
    if (mongoose.connection.readyState === 1) {
      const filter = { isPublished: true };
      if (args.industry) filter.industry = String(args.industry).toUpperCase();
      const items = await Project.find(filter)
        .sort({ order: 1 })
        .limit(5)
        .select('title slug industry summary isSample')
        .lean();
      return { projects: items };
    }
    return {
      projects: [
        { title: 'Aurelia Estates (Sample)', slug: 'aurelia-estates-luxury-real-estate', industry: 'REAL_ESTATE' },
        { title: 'Roast & Ember (Sample)', slug: 'roast-and-ember-artisan-cafe', industry: 'CAFE' },
        { title: 'Kora Loom (Sample)', slug: 'kora-loom-streetwear-ecommerce', industry: 'CLOTHING' },
        { title: 'PulseGrid CRM (Sample)', slug: 'pulsegrid-crm-operations-suite', industry: 'CRM' },
      ],
    };
  }

  return { ok: false, message: 'Unknown tool' };
}

async function callGemini(contents) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new AppError(500, 'AI_NOT_CONFIGURED', 'GEMINI_API_KEY is not configured on the server.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents,
      tools: TOOLS,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 600,
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    console.error('[Gemini] Upstream request failed', {
      status: res.status,
      code: data?.error?.status || 'UPSTREAM_ERROR',
    });
    throw new AppError(502, 'AI_UPSTREAM_ERROR', data?.error?.message || 'Gemini service error');
  }
  return data;
}

async function runFallbackConcierge(messages) {
  const lastText = (messages[messages.length - 1]?.text || '').toLowerCase();
  const actionsTaken = [];

  if (lastText.includes('price') || lastText.includes('cost') || lastText.includes('budget')) {
    return {
      reply:
        'Our websites start at ₹9,990 / $999 with fixed-scope pricing agreed in writing. Full-stack web apps, e-commerce stores, and custom CRMs typically range from ₹25k–₹3L depending on features and timeline. Want to share your requirements and preferred timing?',
      actionsTaken,
      suggestBookingForm: true,
    };
  }

  if (lastText.includes('case') || lastText.includes('work') || lastText.includes('portfolio')) {
    const res = await executeTool('list_case_studies', {});
    const list = (res.projects || [])
      .map((p) => `• ${p.title} (${p.industry}) — /work/${p.slug}`)
      .join('\n');
    return {
      reply: `Here are some of our featured builds:\n${list}\n\nClick "Book / Contact" below if you'd like something similar!`,
      actionsTaken,
      suggestBookingForm: false,
    };
  }

  if (lastText.includes('newsletter') || lastText.includes('subscribe')) {
    const emailMatch = lastText.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
    if (emailMatch) {
      const sub = await executeTool('subscribe_newsletter', { email: emailMatch[0] });
      actionsTaken.push({ tool: 'subscribe_newsletter', result: sub });
      return { reply: sub.message, actionsTaken, suggestBookingForm: false };
    }
    return {
      reply: 'Drop your email address right here and I will add you to our Ember Dispatch newsletter!',
      actionsTaken,
      suggestBookingForm: false,
    };
  }

  if (
    lastText.includes('book') ||
    lastText.includes('contact') ||
    lastText.includes('hire') ||
    lastText.includes('service') ||
    lastText.includes('time') ||
    lastText.includes('timing') ||
    lastText.includes('require') ||
    lastText.includes('website') ||
    lastText.includes('app') ||
    lastText.includes('crm')
  ) {
    return {
      reply:
        "I've opened the quick Booking & Contact form below! Fill in your service, preferred timing, budget, and requirements—it will save to our CRM and email himanshu.goyal.arain@gmail.com immediately.",
      actionsTaken,
      suggestBookingForm: true,
    };
  }

  return {
    reply:
      'Welcome to The Angaar Labs! We build high-converting websites, D2C e-commerce stores, and custom CRMs (with 3 months post-launch support). You can ask about pricing, browse case studies, or switch to the "Book / Contact" tab to send your requirements & preferred timing directly to our team.',
    actionsTaken,
    suggestBookingForm: false,
  };
}

async function runAiConcierge(messages) {
  try {
    const contents = messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const actionsTaken = [];
    let geminiResponse = await callGemini(contents);
    let candidate = geminiResponse.candidates?.[0]?.content;

    for (let i = 0; i < 2; i++) {
      const fnPart = candidate?.parts?.find((p) => p.functionCall);
      if (!fnPart) break;

      const { name, args } = fnPart.functionCall;
      const toolResult = await executeTool(name, args || {});
      actionsTaken.push({ tool: name, result: toolResult });

      contents.push(candidate);
      contents.push({
        role: 'user',
        parts: [
          {
            functionResponse: {
              name,
              response: toolResult,
            },
          },
        ],
      });

      geminiResponse = await callGemini(contents);
      candidate = geminiResponse.candidates?.[0]?.content;
    }

    const reply =
      candidate?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('\n') ||
      "I'm here to help! Ask me about our services, pricing, or use the Book / Contact tab to send your requirements.";

    return { reply, actionsTaken, suggestBookingForm: false };
  } catch (err) {
    console.warn('[Gemini] Fallback activated', { code: err.code || err.name || 'ERROR' });
    return runFallbackConcierge(messages);
  }
}

module.exports = { runAiConcierge };
