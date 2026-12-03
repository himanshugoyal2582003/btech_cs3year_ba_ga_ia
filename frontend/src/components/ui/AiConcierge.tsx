'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarClock,
  CheckCircle2,
  Flame,
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { sendAiChatMessage, submitContact } from '@/lib/api';
import { cn } from '@/lib/cn';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  badge?: string;
  showFormCta?: boolean;
}

const QUICK_PROMPTS = [
  'Book a project call',
  'What are your prices?',
  'Show sample case studies',
  'Subscribe to newsletter',
];

const SERVICES = [
  'Web Design & UI Systems',
  'Full-Stack Web Development',
  'E-commerce & D2C Stores',
  'CRMs, Portals & SaaS',
  'Brand Identity & Launch',
  'Website + Ordering',
];

const TIMINGS = ['ASAP (1–2 weeks)', 'This Month', '1–2 Months', 'Flexible'];
const BUDGETS = ['₹10k – ₹25k', '₹25k – ₹50k', '₹50k – ₹1L', '₹1L – ₹3L', '$1k – $3k'];

export function AiConcierge() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'chat' | 'book'>('chat');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hey! I'm Angaar AI. Ask me about our services, pricing, or case studies—or switch to the Book / Contact tab to send your requirements & preferred timing directly to our team.",
    },
  ]);

  // Embedded booking/contact form state
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    service: SERVICES[1],
    timing: TIMINGS[0],
    budget: BUDGETS[2],
    message: '',
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading, tab]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const apiHistory = nextMessages.map((m) => ({ role: m.role, text: m.text }));
      const res = await sendAiChatMessage(apiHistory);

      let badge: string | undefined;
      if (res.data.actionsTaken?.some((a) => a.tool === 'book_project_enquiry')) {
        badge = 'Booking Saved & Brevo Email Sent';
      } else if (res.data.actionsTaken?.some((a) => a.tool === 'subscribe_newsletter')) {
        badge = 'Subscribed to Newsletter';
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: res.data.reply,
          badge,
          showFormCta: Boolean(res.data.suggestBookingForm),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text:
            err instanceof Error
              ? `Note: ${err.message}. You can submit your requirements right here using the Book / Contact tab!`
              : 'Unable to reach Angaar AI right now. Use the Book / Contact tab below!',
          showFormCta: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');
    setBookingSuccess('');
    if (bookingForm.name.trim().length < 2) {
      setBookingError('Please enter your name.');
      return;
    }
    if (!bookingForm.email.includes('@')) {
      setBookingError('Please enter a valid email.');
      return;
    }
    if (bookingForm.message.trim().length < 10) {
      setBookingError('Please share at least 10 characters about your requirements.');
      return;
    }

    setBookingLoading(true);
    try {
      const res = await submitContact(bookingForm);
      setBookingSuccess(
        res.message || 'Sent! Our team (himanshu.goyal.arain@gmail.com) will reply within 24 hours.'
      );
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: `Booked! We received your ${bookingForm.service} request (${bookingForm.timing}, ${bookingForm.budget}) and sent a Brevo confirmation email.`,
          badge: 'Booking Saved & Email Sent',
        },
      ]);
      setBookingForm({
        name: '',
        email: '',
        service: SERVICES[1],
        timing: TIMINGS[0],
        budget: BUDGETS[2],
        message: '',
      });
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Unable to submit right now.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close Angaar AI Concierge' : 'Open Angaar AI Concierge'}
        className="fixed bottom-6 right-6 z-50 flex h-14 items-center gap-2.5 rounded-full border border-ember-flame/50 bg-ember px-5 text-sm font-semibold text-white shadow-ember-lg transition-transform hover:scale-105 hover:bg-ember-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <Sparkles className="h-5 w-5 text-ember-gold" />
            <span className="hidden sm:inline">Ask Angaar AI</span>
            <MessageSquare className="h-4 w-4 sm:hidden" />
          </>
        )}
      </button>

      {/* Chat & Booking Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="Angaar AI Concierge"
            className="fixed bottom-24 right-4 z-50 flex h-[560px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-ember/40 bg-surface shadow-card sm:right-6"
          >
            {/* Header + Tabs */}
            <div className="border-b border-border bg-base/90 px-5 pt-4 pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ember-gradient text-white shadow-ember">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-ink">Angaar AI Concierge</h3>
                    <p className="text-[11px] text-ash">Chat · Book Service · Email Team</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-ash hover:bg-surface-elevated hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-surface p-1">
                <button
                  type="button"
                  onClick={() => setTab('chat')}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition',
                    tab === 'chat' ? 'bg-ember text-white' : 'text-ash hover:text-ink'
                  )}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  AI Chat
                </button>
                <button
                  type="button"
                  onClick={() => setTab('book')}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition',
                    tab === 'book' ? 'bg-ember text-white' : 'text-ash hover:text-ink'
                  )}
                >
                  <CalendarClock className="h-3.5 w-3.5" />
                  Book / Contact
                </button>
              </div>
            </div>

            {tab === 'chat' ? (
              <>
                <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        'flex flex-col',
                        msg.role === 'user' ? 'items-end' : 'items-start'
                      )}
                    >
                      <div
                        className={cn(
                          'max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line',
                          msg.role === 'user'
                            ? 'bg-ember text-white rounded-br-xs'
                            : 'border border-border bg-base text-ink rounded-bl-xs'
                        )}
                      >
                        {msg.text}
                      </div>
                      {msg.badge && (
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {msg.badge}
                        </span>
                      )}
                      {msg.showFormCta && (
                        <button
                          type="button"
                          onClick={() => setTab('book')}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-ember/50 bg-ember/15 px-3 py-1.5 text-xs font-semibold text-ember-flame hover:bg-ember hover:text-white transition"
                        >
                          <CalendarClock className="h-3.5 w-3.5" />
                          Open Booking & Contact Form
                        </button>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="flex items-center gap-2 text-xs text-ash">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-ember" />
                      <span>Thinking...</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-1.5 overflow-x-auto border-t border-border bg-base/50 px-4 py-2">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => {
                        if (q === 'Book a project call') {
                          setTab('book');
                        } else {
                          sendMessage(q);
                        }
                      }}
                      disabled={loading}
                      className="shrink-0 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-ash transition hover:border-ember/50 hover:text-ink disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="flex items-center gap-2 border-t border-border bg-base p-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, timing, pricing..."
                    className="flex-1 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ash/60 focus:border-ember focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember text-white transition hover:bg-ember-flame disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="flex-1 space-y-3 overflow-y-auto p-4 text-sm"
              >
                <p className="text-xs text-ash">
                  Share your service, preferred timing & requirements. We’ll email a confirmation
                  and notify <span className="text-ink font-medium">The Angaar Labs</span>.
                </p>

                {bookingSuccess && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                    {bookingSuccess}
                  </div>
                )}
                {bookingError && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                    {bookingError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    required
                    placeholder="Your Name *"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    className="rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email *"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                    className="rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ash">
                    Service Needed
                  </label>
                  <select
                    value={bookingForm.service}
                    onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-ash">
                      Preferred Timing
                    </label>
                    <select
                      value={bookingForm.timing}
                      onChange={(e) => setBookingForm({ ...bookingForm, timing: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                    >
                      {TIMINGS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-ash">
                      Budget
                    </label>
                    <select
                      value={bookingForm.budget}
                      onChange={(e) => setBookingForm({ ...bookingForm, budget: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                    >
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ash">
                    Requirements & Details *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="What are you building, key features, and target launch date?"
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-base px-3 py-2 text-xs text-ink focus:border-ember focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-ember py-2.5 text-xs font-semibold text-white transition hover:bg-ember-flame disabled:opacity-50"
                >
                  {bookingLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Submit & Send Email
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
