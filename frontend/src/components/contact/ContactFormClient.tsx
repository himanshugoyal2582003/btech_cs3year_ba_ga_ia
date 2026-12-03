'use client';

import { useState } from 'react';
import { z } from 'zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { submitContact, ApiError } from '@/lib/api';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters)'),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().optional(),
  budget: z.string().min(1, 'Please select a budget range'),
  service: z.string().min(1, 'Please select a service'),
  timing: z.string().optional(),
  message: z.string().trim().min(10, 'Tell us a bit more (at least 10 characters)'),
});

const TIMING_OPTIONS = [
  'ASAP (1–2 weeks)',
  'This Month',
  '1–2 Months',
  'Flexible',
];

const BUDGET_OPTIONS = [
  '₹10k – ₹25k',
  '₹25k – ₹50k',
  '₹50k – ₹1L',
  '₹1L – ₹3L',
  '$1k – $3k',
  '$3k+',
];

const SERVICE_OPTIONS = [
  'Web Design & UI Systems',
  'Full-Stack Web Development',
  'E-commerce & D2C Stores',
  'CRMs, Portals & SaaS',
  'Brand Identity & Launch',
  'Website + Ordering',
];

export function ContactFormClient({
  defaultService = '',
  compact = false,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: '₹50k – ₹1L',
    service: defaultService || SERVICE_OPTIONS[1],
    timing: TIMING_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [serverError, setServerError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setServerError('');

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] || '');
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContact(parsed.data);
      setSuccessMsg(res.message || "Thanks! We'll get back within 24 hours.");
      setForm({
        name: '',
        email: '',
        company: '',
        budget: '₹50k – ₹1L',
        service: SERVICE_OPTIONS[1],
        timing: TIMING_OPTIONS[0],
        message: '',
      });
    } catch (err) {
      if (err instanceof ApiError && err.details) {
        const fieldErrors: Record<string, string> = {};
        err.details.forEach((d) => {
          if (d.path && d.message) fieldErrors[d.path] = d.message;
        });
        setErrors(fieldErrors);
      }
      setServerError(err instanceof Error ? err.message : 'Failed to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? 'rounded-3xl border border-ember/35 bg-surface/90 p-6 shadow-ember backdrop-blur-xl'
          : 'rounded-3xl border border-border bg-surface p-7 sm:p-10'
      }
    >
      {compact && (
        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-ember-flame">
            Quick Project Brief
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-ink">
            Start your build today
          </h2>
        </div>
      )}
      {successMsg && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Enquiry received!</p>
            <p className="mt-0.5 opacity-90">{successMsg}</p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Rahul Mehta"
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="rahul@company.com"
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Company / Brand
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Cafe Delight"
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          />
        </div>

        <div>
          <label htmlFor="contact-timing" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Preferred Timing
          </label>
          <select
            id="contact-timing"
            name="timing"
            value={form.timing}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          >
            {TIMING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Service Needed *
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-xs font-semibold uppercase tracking-wider text-ash">
            Budget Range *
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && <p className="mt-1.5 text-xs text-rose-400">{errors.budget}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-ash">
          Project Brief *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={compact ? 3 : 5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your product, goals, and target launch timeline..."
          className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-ash">
          We respond to every enquiry within 24 hours.
        </p>
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Enquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
