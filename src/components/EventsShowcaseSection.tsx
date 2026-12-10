import React, { useState } from 'react';
import { MapPin, Award, Layers, Sparkles, Check, ArrowRight } from 'lucide-react';
import {
  EVENT_EXECUTION,
  EVENTS_ROLE,
  EventExperience,
  ImageSlotKey,
  SELECTED_EVENTS,
} from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { Reveal } from './Reveal';

interface EventsShowcaseSectionProps {
  images: Record<ImageSlotKey, string>;
}

const CATEGORIES = [
  'All Events',
  'Governor House & Diplomatic',
  'Expos & Trade Fairs',
  'University & Youth',
  'Sports & Community',
] as const;

export const EventsShowcaseSection: React.FC<EventsShowcaseSectionProps> = ({ images }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Events');
  const [activeEvent, setActiveEvent] = useState<EventExperience>(SELECTED_EVENTS[8]);

  const filteredEvents =
    selectedCategory === 'All Events'
      ? SELECTED_EVENTS
      : SELECTED_EVENTS.filter((ev) => ev.category === selectedCategory);

  const displayedActive = filteredEvents.some((ev) => ev.id === activeEvent.id)
    ? activeEvent
    : filteredEvents[0] || SELECTED_EVENTS[0];

  return (
    <section
      id="events"
      className="relative bg-[#0E0D0B] text-[#FAF6F0] py-28 sm:py-36 overflow-hidden border-y border-[rgba(212,169,119,0.18)]"
    >
      {/* Dramatic Ambient Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] h-[560px] w-[560px] rounded-full bg-[#D4A977]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-10%] h-[460px] w-[460px] rounded-full bg-[#9A6B4C]/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[#D4A977]">
                <span>04 / Experiential Footprint</span>
                <span className="h-px w-10 bg-[#D4A977]/50" />
                <span>13 Flagship Activations</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.04] tracking-tight text-[#FAF6F0]">
                Events &amp;{' '}
                <span className="italic text-gold-gradient">Brand Activations</span>
              </h2>
            </div>

            <div className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-[#D4A977]/25 px-6 py-4 max-w-md shadow-xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4A977]">
                My Role
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#EDE6DC] leading-relaxed">
                {EVENTS_ROLE}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={70}>
          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'All Events'
                  ? SELECTED_EVENTS.length
                  : SELECTED_EVENTS.filter((e) => e.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D4A977] text-[#0B0A09] font-semibold shadow-[0_0_24px_rgba(212,169,119,0.35)]'
                      : 'bg-white/[0.03] text-[#C9C0B4] border border-white/10 hover:border-[#D4A977]/50 hover:text-white'
                  }`}
                >
                  {category}{' '}
                  <span className={active ? 'opacity-80' : 'text-[#8D8377]'}>({count})</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive Split Ledger + Sticky 3D Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 7 Cols: Interactive Numbered Ledger */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden">
            {filteredEvents.map((event) => {
              const isSelected = displayedActive.id === event.id;
              return (
                <button
                  key={event.id}
                  type="button"
                  onMouseEnter={() => setActiveEvent(event)}
                  onClick={() => setActiveEvent(event)}
                  className={`group w-full text-left px-5 sm:px-7 py-4.5 transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#D4A977]/18 via-[#D4A977]/06 to-transparent border-l-2 border-l-[#D4A977]'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#D4A977] bg-[#D4A977] text-[#0B0A09] font-bold'
                          : 'border-white/15 text-[#8D8377] group-hover:border-[#D4A977]/40'
                      }`}
                    >
                      {event.code}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-sans text-sm sm:text-base font-semibold tracking-tight transition-colors ${
                          isSelected ? 'text-[#FAF6F0]' : 'text-[#DED6CA] group-hover:text-white'
                        }`}
                      >
                        {event.title}
                      </h3>
                      <p className="text-xs text-[#9C9286] mt-0.5 truncate flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-[#D4A977]/80 shrink-0" />
                        {event.venueOrHost}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`hidden sm:inline-flex rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider ${
                        isSelected
                          ? 'bg-[#D4A977]/20 text-[#F4DEC2] border border-[#D4A977]/35'
                          : 'bg-white/[0.04] text-[#8D8377]'
                      }`}
                    >
                      {event.category.split(' ')[0]}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected
                          ? 'text-[#D4A977] translate-x-0.5'
                          : 'text-white/20 group-hover:text-white/60'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Sticky 3D Event Visual Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 perspective-stage">
            <Tilt3DCard maxTilt={8} glareOpacity={0.22} className="rounded-3xl">
              <div className="rounded-3xl overflow-hidden bg-[#171512] border border-[#D4A977]/30 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={images[displayedActive.imageKey]}
                    alt={displayedActive.title}
                    className="h-full w-full object-cover transition-transform duration-700 scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171512] via-[#171512]/25 to-transparent" />

                  <div className="translate-z-24 absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B0A09]/85 backdrop-blur-md border border-[#D4A977]/40 px-3.5 py-1.5 text-[11px] font-mono text-[#F4DEC2]">
                    <Sparkles className="h-3 w-3 text-[#D4A977]" />
                    Activation #{displayedActive.code} / 13
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#EDE6DC]">
                    <span className="inline-flex items-center gap-1.5 font-medium bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <MapPin className="h-3.5 w-3.5 text-[#D4A977]" />
                      {displayedActive.venueOrHost}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D4A977]">
                    {displayedActive.category}
                  </div>
                  <h4 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6F0] leading-snug">
                    {displayedActive.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4BBAE]">
                    {displayedActive.highlight}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white/[0.03] p-3.5 border border-white/[0.08]">
                      <div className="text-[#8D8377] font-mono text-[10px] uppercase">
                        Representation
                      </div>
                      <div className="mt-1 font-medium text-[#FAF6F0] flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-[#D4A977]" />
                        Official Brand Partner
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] p-3.5 border border-white/[0.08]">
                      <div className="text-[#8D8377] font-mono text-[10px] uppercase">
                        Supervision
                      </div>
                      <div className="mt-1 font-medium text-[#FAF6F0] flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#D4A977]" />
                        On-Ground Lifecycle
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Event Management & Execution 8-Step Blueprint */}
        <Reveal delay={110}>
          <div className="mt-24 pt-16 border-t border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4A977]">
                  360° Execution Architecture
                </span>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#FAF6F0]">
                  Event Management &amp; <span className="italic text-[#E5BE8E]">Execution</span>
                </h3>
                <p className="mt-3 text-base text-[#C4BBAE] leading-relaxed">
                  {EVENT_EXECUTION.intro}
                </p>
              </div>
              <div className="font-mono text-xs text-[#8D8377] uppercase tracking-[0.18em]">
                08-Stage Operational Pipeline
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EVENT_EXECUTION.keyAreas.map((area, idx) => (
                <Tilt3DCard key={area} maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                  <div className="h-full rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#D4A977]/45 p-5 sm:p-6 transition-all flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#D4A977] bg-[#D4A977]/12 px-2.5 py-1 rounded-md border border-[#D4A977]/25">
                        STEP 0{idx + 1}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#D4A977]/15 text-[#D4A977]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-medium leading-relaxed text-[#EDE6DC]">
                      {area}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
