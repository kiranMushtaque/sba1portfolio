import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Compass,
  Sparkles,
  SlidersHorizontal,
  ArrowUp,
  Edit3,
} from 'lucide-react';
import {
  BEYOND_WORK_CONTENT,
  ContactDetails,
  ImageSlotKey,
} from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { Reveal } from './Reveal';

interface BeyondAndContactSectionProps {
  images: Record<ImageSlotKey, string>;
  contact: ContactDetails;
  onOpenStudio: () => void;
}

export const BeyondAndContactSection: React.FC<BeyondAndContactSectionProps> = ({
  images,
  contact,
  onOpenStudio,
}) => {
  const [activeInterestIdx, setActiveInterestIdx] = useState<number>(0);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    topic: 'Brand Management & Strategy',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  const formatContactHref = (type: 'email' | 'linkedin' | 'whatsapp', value: string) => {
    const trimmed = value.trim();
    if (!trimmed || trimmed.toLowerCase() === 'to be added') return null;
    if (type === 'email') return `mailto:${trimmed}`;
    if (type === 'linkedin') {
      return trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    }
    if (type === 'whatsapp') {
      const digits = trimmed.replace(/[^\d]/g, '');
      return digits ? `https://wa.me/${digits}` : null;
    }
    return null;
  };

  return (
    <>
      {/* SECTION 8 — BEYOND WORK | MY PERSONAL SIDE */}
      <section
        id="beyond-work"
        className="bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] py-28 sm:py-36 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  <span>07 / Personal Dimension</span>
                  <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                </div>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)]">
                  Beyond Work{' '}
                  <span className="italic text-gold-gradient">| My Personal Side</span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {BEYOND_WORK_CONTENT.intro}
              </p>
            </div>
          </Reveal>

          {/* Dual 3D Visual Frames + 5 Interactive Personal Cards */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Visual Pair */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <Reveal delay={60}>
                <Tilt3DCard maxTilt={7} glareOpacity={0.2} className="rounded-3xl">
                  <div
                    className={`group relative overflow-hidden rounded-3xl border transition-all shadow-[var(--shadow-luxe)] ${
                      activeInterestIdx <= 1
                        ? 'border-[var(--border-strong)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#151311]">
                      <img
                        src={images.beyondMotorcycle}
                        alt="Motorcycle Riding and Exploring New Places"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/20 to-transparent" />
                    <div className="translate-z-24 absolute bottom-5 left-6 right-6 text-[#FAF6F0]">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#E5BE8E]">
                        <Compass className="h-3 w-3" />
                        Adventure &amp; Open Horizon
                      </div>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium">
                        Motorcycle Riding &amp; Exploring New Places
                      </h3>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>

              <Reveal delay={130}>
                <Tilt3DCard maxTilt={7} glareOpacity={0.2} className="rounded-3xl">
                  <div
                    className={`group relative overflow-hidden rounded-3xl border transition-all shadow-[var(--shadow-luxe)] ${
                      activeInterestIdx >= 2
                        ? 'border-[var(--border-strong)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#151311]">
                      <img
                        src={images.beyondHenna}
                        alt="Henna Art, Makeup and Personal Creativity"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/20 to-transparent" />
                    <div className="translate-z-24 absolute bottom-5 left-6 right-6 text-[#FAF6F0]">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#E5BE8E]">
                        <Sparkles className="h-3 w-3" />
                        Artistry, Beauty &amp; Craft
                      </div>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium">
                        Personal Creativity, Makeup &amp; Henna Art
                      </h3>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            </div>

            {/* Right 5 Personal Interest Cards */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-3.5">
              {BEYOND_WORK_CONTENT.interests.map((interest, idx) => {
                const isFocused = activeInterestIdx === idx;
                return (
                  <Reveal key={interest.title} delay={idx * 60}>
                    <div
                      onMouseEnter={() => setActiveInterestIdx(idx)}
                      onClick={() => setActiveInterestIdx(idx)}
                      className={`group rounded-2xl border p-5 sm:p-6 transition-all cursor-pointer ${
                        isFocused
                          ? 'bg-[var(--bg-card)] border-[var(--border-strong)] shadow-lg'
                          : 'bg-[var(--bg-primary)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3.5">
                          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                            {interest.title}
                          </h3>
                        </div>
                        <span className="rounded-full bg-[var(--bg-pill)] border border-[var(--border-strong)] px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-gold)]">
                          {interest.tag}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] pl-7">
                        {interest.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — CONTACT ME */}
      <section
        id="contact"
        className="bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] py-28 sm:py-36 relative overflow-hidden transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[var(--accent-gold)]/10 blur-[140px]"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 6 Cols: Direct Contact Info */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                    <span>08 / Contact Me</span>
                    <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                  </div>
                  <button
                    type="button"
                    onClick={onOpenStudio}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <Edit3 className="h-3 w-3 text-[var(--accent-gold)]" />
                    Update Contact Links
                  </button>
                </div>

                <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-[var(--text-primary)]">
                  Let&apos;s Connect &amp;{' '}
                  <span className="italic text-gold-gradient">Create Opportunities.</span>
                </h2>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl">
                  For professional collaborations, brand partnerships, marketing projects and event opportunities.
                </p>

                {/* Contact Channels List */}
                <div className="mt-10 space-y-3.5">
                  {/* Location */}
                  <div className="flex items-center gap-4 rounded-2xl bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 sm:p-5 transition-colors">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-pill)] border border-[var(--border-strong)] text-[var(--accent-gold)]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Location
                      </div>
                      <div className="mt-0.5 text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                        {contact.location}
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 sm:p-5 transition-colors">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-pill)] border border-[var(--border-strong)] text-[var(--accent-gold)]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                          aria-hidden="true"
                        >
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          LinkedIn
                        </div>
                        {formatContactHref('linkedin', contact.linkedin) ? (
                          <a
                            href={formatContactHref('linkedin', contact.linkedin)!}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)] underline-offset-4 hover:underline"
                          >
                            {contact.linkedin}
                          </a>
                        ) : (
                          <div className="mt-0.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                            {contact.linkedin}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 sm:p-5 transition-colors">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-pill)] border border-[var(--border-strong)] text-[var(--accent-gold)]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          Email
                        </div>
                        {formatContactHref('email', contact.email) ? (
                          <a
                            href={formatContactHref('email', contact.email)!}
                            className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)] underline-offset-4 hover:underline"
                          >
                            {contact.email}
                          </a>
                        ) : (
                          <div className="mt-0.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                            {contact.email}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 sm:p-5 transition-colors">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-pill)] border border-[var(--border-strong)] text-[var(--accent-gold)]">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          WhatsApp
                        </div>
                        {formatContactHref('whatsapp', contact.whatsapp) ? (
                          <a
                            href={formatContactHref('whatsapp', contact.whatsapp)!}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)] underline-offset-4 hover:underline"
                          >
                            {contact.whatsapp}
                          </a>
                        ) : (
                          <div className="mt-0.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                            {contact.whatsapp}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right 6 Cols: Interactive Collaboration Inquiry Card */}
            <div className="lg:col-span-6">
              <Reveal delay={100}>
                <Tilt3DCard maxTilt={4} glareOpacity={0.12} className="rounded-3xl">
                  <div className="rounded-3xl bg-[var(--bg-card)] backdrop-blur-xl border border-[var(--border-strong)] p-7 sm:p-10 shadow-[var(--shadow-luxe)]">
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      Executive Collaboration Brief
                    </div>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                      Start a Conversation
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">
                      Share details about your brand, campaign, or upcoming event partnership.
                    </p>

                    {submitted ? (
                      <div className="mt-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] p-7 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-pill)] text-[var(--accent-gold)] border border-[var(--border-strong)]">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h4 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                          Thank You, {formState.name}!
                        </h4>
                        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                          Your collaboration brief regarding{' '}
                          <span className="font-semibold text-[var(--accent-gold)]">
                            {formState.topic}
                          </span>{' '}
                          has been prepared for Saba Shah.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setFormState({
                              name: '',
                              organization: '',
                              topic: 'Brand Management & Strategy',
                              message: '',
                            });
                          }}
                          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0A09] hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                              Your Name *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Ahmed Raza"
                              value={formState.name}
                              onChange={(e) =>
                                setFormState({ ...formState, name: e.target.value })
                              }
                              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                              Company / Institution
                            </label>
                            <input
                              type="text"
                              placeholder="Brand or Organization"
                              value={formState.organization}
                              onChange={(e) =>
                                setFormState({ ...formState, organization: e.target.value })
                              }
                              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                            Collaboration Focus
                          </label>
                          <select
                            value={formState.topic}
                            onChange={(e) =>
                              setFormState({ ...formState, topic: e.target.value })
                            }
                            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                          >
                            <option>Brand Management &amp; Strategy</option>
                            <option>Event &amp; Partnership Management</option>
                            <option>Digital Marketing &amp; Social Media</option>
                            <option>Custom Corporate Branding</option>
                            <option>Executive Opportunity / Consultation</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                            Project or Opportunity Brief *
                          </label>
                          <textarea
                            rows={4}
                            required
                            placeholder="Tell me about your brand goals, event timeline, or collaboration idea..."
                            value={formState.message}
                            onChange={(e) =>
                              setFormState({ ...formState, message: e.target.value })
                            }
                            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-gold)] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0A09] hover:opacity-90 transition-opacity shadow-[0_10px_30px_rgba(212,169,119,0.28)] cursor-pointer"
                        >
                          Send Collaboration Note
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    )}
                  </div>
                </Tilt3DCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* LUXURY EDITORIAL FOOTER */}
      <footer className="bg-[#080706] text-[#C9C0B4] border-t border-white/10 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A977]/40 bg-[#D4A977]/10 font-serif text-base font-semibold italic text-[#D4A977]">
                SS
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#FAF6F0]">
                Saba Shah
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4A977]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D8377]">
                Karachi, Pakistan
              </span>
            </div>
            <p className="mt-2 text-xs text-[#8D8377]">
              Building Brands. Creating Experiences. Making Things Happen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A977]/35 bg-[#D4A977]/10 px-4.5 py-2.5 text-xs font-medium text-[#F4DEC2] hover:bg-[#D4A977] hover:text-[#0B0A09] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize Photos &amp; Links
            </button>

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#EDE8DF] hover:border-[#D4A977] hover:bg-[#D4A977] hover:text-[#0B0A09] transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
