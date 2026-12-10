import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  CheckCircle2,
  GraduationCap,
  Layers,
  MapPin,
  Menu,
  Moon,
  Orbit,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  BRAND_PROJECTS,
  BrandProject,
  ContactDetails,
  DEFAULT_CONTACT,
  DEFAULT_IMAGES,
  EDUCATION_CERTIFICATIONS,
  EXPERIENCE_CONTENT,
  HERO_CONTENT,
  ImageSlotKey,
  SKILLS_CONTENT,
} from './data/portfolioData';
import { HeroSculpture3D } from './components/HeroSculpture3D';
import { Tilt3DCard } from './components/Tilt3DCard';
import { Reveal } from './components/Reveal';
import { SkillsOrbit3D } from './components/SkillsOrbit3D';
import { BrandCaseStudyModal } from './components/BrandCaseStudyModal';
import { EventsShowcaseSection } from './components/EventsShowcaseSection';
import { BeyondAndContactSection } from './components/BeyondAndContactSection';
import { CustomizeStudioDrawer } from './components/CustomizeStudioDrawer';

const STORAGE_IMAGES_KEY = 'saba_shah_portfolio_images_v1';
const STORAGE_CONTACT_KEY = 'saba_shah_portfolio_contact_v1';
const STORAGE_THEME_KEY = 'saba_shah_portfolio_theme_v1';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'portfolio', label: 'Brands', href: '#portfolio' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'beyond-work', label: 'Beyond Work', href: '#beyond-work' },
];

const MARQUEE_HIGHLIGHTS = [
  'Nature Water',
  'Brand Management',
  'Governor House Activations',
  'Asia Water',
  'Pardah Collection',
  "PTBPL Women's Cricket League",
  'Nature Custom',
  'IBA TechBaithak',
  'Digital Strategy',
  'IQRA University Spectrum 2.0',
  'Greenwich 25th Convocation',
];

const HERO_METRICS = [
  {
    value: '04',
    label: 'Signature Brands',
    sub: 'FMCG, Corporate & Fashion',
  },
  {
    value: '13+',
    label: 'Flagship Activations',
    sub: 'Governor House, Expos & Campuses',
  },
  {
    value: '10+',
    label: 'Leadership Pillars',
    sub: 'Strategy to Influencer & PR',
  },
  {
    value: '360°',
    label: 'Campaign Execution',
    sub: 'Concept • Digital • On-Ground',
  },
];

const RESPONSIBILITY_FILTERS = [
  { id: 'all', label: 'All Responsibilities (10)', indices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: 'strategy', label: 'Brand & Positioning', indices: [0, 3, 5, 8] },
  { id: 'digital', label: 'Digital & Campaigns', indices: [1, 2, 4, 9] },
  { id: 'partnerships', label: 'Events & Influencers', indices: [6, 7] },
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [activeBrandModal, setActiveBrandModal] = useState<BrandProject | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [respFilter, setRespFilter] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });

  const [theme, setTheme] = useState<'obsidian' | 'ivory'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'ivory' || saved === 'obsidian') return saved;
    } catch {
      // Ignore
    }
    return 'obsidian';
  });

  const [images, setImages] = useState<Record<ImageSlotKey, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IMAGES_KEY);
      if (saved) {
        return { ...DEFAULT_IMAGES, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore
    }
    return DEFAULT_IMAGES;
  });

  const [contact, setContact] = useState<ContactDetails>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONTACT_KEY);
      if (saved) {
        return { ...DEFAULT_CONTACT, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore
    }
    return DEFAULT_CONTACT;
  });

  // Apply data-theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Scroll progress + active section spy
  useEffect(() => {
    const sectionIds = ['home', 'about', 'experience', 'portfolio', 'events', 'skills', 'beyond-work', 'contact'];

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    const onMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const handleUpdateImage = (key: ImageSlotKey, newUrl: string) => {
    setImages((prev) => {
      const next = { ...prev, [key]: newUrl };
      try {
        localStorage.setItem(STORAGE_IMAGES_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota limits
      }
      return next;
    });
  };

  const handleResetAllImages = () => {
    setImages(DEFAULT_IMAGES);
    try {
      localStorage.removeItem(STORAGE_IMAGES_KEY);
    } catch {
      // Ignore
    }
  };

  const handleUpdateContact = (updated: ContactDetails) => {
    setContact(updated);
    try {
      localStorage.setItem(STORAGE_CONTACT_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const activeRespIndices =
    RESPONSIBILITY_FILTERS.find((f) => f.id === respFilter)?.indices ||
    RESPONSIBILITY_FILTERS[0].indices;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative transition-colors duration-300">
      {/* TOP LIQUID-GOLD SCROLL PROGRESS LINE */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#B38256] via-[#E5BE8E] to-[#D4A977] shadow-[0_0_12px_rgba(212,169,119,0.8)] transition-[width] duration-75"
        />
      </div>

      {/* DESKTOP AMBIENT CURSOR SPOTLIGHT */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(560px circle at ${cursorPos.x}px ${cursorPos.y}px, ${
            theme === 'obsidian'
              ? 'rgba(212, 169, 119, 0.065)'
              : 'rgba(154, 107, 76, 0.055)'
          }, transparent 45%)`,
        }}
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
      />

      {/* FLOATING LUXURY GLASS HEADER */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border-subtle)] py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a href="#home" className="group flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] font-serif text-base font-semibold italic text-[var(--accent-gold)] transition-transform duration-300 group-hover:scale-105">
              SS
            </span>
            <div>
              <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)] block leading-none">
                Saba Shah
              </span>
              <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] mt-0.5">
                Brand &amp; Growth Leader
              </span>
            </div>
          </a>

          {/* Nav Pills */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 backdrop-blur-md p-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isCurrent
                      ? 'bg-[var(--accent-gold)] text-[#0B0A09] font-semibold shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Photo Studio + Connect */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'obsidian' ? 'ivory' : 'obsidian'))}
              title={
                theme === 'obsidian'
                  ? 'Switch to Alabaster Ivory Mode'
                  : 'Switch to Obsidian Gold Mode'
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'obsidian' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span className="hidden md:inline font-mono text-[11px]">Ivory</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span className="hidden md:inline font-mono text-[11px]">Obsidian</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              title="Upload your own photos or update links"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <span className="hidden md:inline">Studio</span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0A09] hover:opacity-90 transition-opacity shadow-[0_6px_24px_rgba(212,169,119,0.28)]"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card-solid)] px-6 py-6 shadow-2xl">
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setStudioOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--accent-gold)]"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Customize Photos
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0A09]"
                >
                  Let&apos;s Connect
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ===================================================================
          SECTION 1 — HERO (HOME) WITH THREE.JS 3D GYROSCOPIC SCULPTURE
      =================================================================== */}
      <section
        id="home"
        className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden editorial-grain"
      >
        {/* Interactive Three.js 3D Sculpture */}
        <HeroSculpture3D
          theme={theme}
          className="absolute -top-6 right-[-20%] sm:right-[-8%] lg:right-[0%] w-[460px] h-[460px] sm:w-[650px] sm:h-[650px] lg:w-[760px] lg:h-[760px] opacity-90 z-0"
        />

        {/* Ambient Luxury Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-[-12%] h-[480px] w-[480px] rounded-full bg-[var(--accent-gold)]/12 blur-[150px] z-0"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left 7 Columns: Executive Headline & Introduction */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-gold)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-gold)]" />
                </span>
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                <span className="text-[var(--text-primary)] font-medium">
                  {HERO_CONTENT.location}
                </span>
                <span className="text-[var(--text-muted)]">•</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-gold)]">
                  Executive Portfolio
                </span>
              </div>

              <h1 className="mt-6 font-serif text-[46px] sm:text-[64px] lg:text-[74px] font-medium leading-[1.01] tracking-[-0.02em] text-[var(--text-primary)]">
                Building Brands.{' '}
                <span className="block italic text-gold-gradient">
                  Creating Experiences.
                </span>
                <span className="block">Making Things Happen.</span>
              </h1>

              {/* 4 Core Discipline Badges */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {HERO_CONTENT.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--text-primary)]"
                  >
                    {pillar}
                  </span>
                ))}
              </div>

              <div className="mt-7 space-y-4 max-w-2xl text-[15px] sm:text-base leading-[1.76] text-[var(--text-secondary)]">
                <p>{HERO_CONTENT.welcomePrimary}</p>
                <p>{HERO_CONTENT.welcomeSecondary}</p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-gold)] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0A09] hover:opacity-90 transition-opacity shadow-[0_14px_38px_rgba(212,169,119,0.32)]"
                >
                  Explore Brands &amp; Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/85 backdrop-blur-md px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
                >
                  13 Event Activations
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Multi-Plane 3D Executive Portrait Stage */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[430px] perspective-stage">
                {/* Decorative Subtle Rotating Halo Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 rounded-[38px] border border-dashed border-[var(--border-strong)] opacity-45 hidden sm:block"
                />

                <Tilt3DCard maxTilt={9.5} glareOpacity={0.24} className="rounded-[30px]">
                  <div className="group relative rounded-[30px] bg-[var(--bg-card)] backdrop-blur-xl p-3 sm:p-3.5 border border-[var(--border-strong)] shadow-[var(--shadow-luxe)]">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[#191614]">
                      <img
                        src={images.portrait}
                        alt="Saba Shah — Brand Manager & Marketing Strategist"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/15 to-transparent" />

                      {/* Subtle Quick Photo Swap Trigger on Hover */}
                      <button
                        type="button"
                        onClick={() => setStudioOpen(true)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#D4A977] cursor-pointer"
                      >
                        <Camera className="h-3 w-3 text-[#D4A977]" />
                        Swap Portrait
                      </button>

                      {/* Nameplate inside Portrait */}
                      <div className="translate-z-24 absolute bottom-5 left-5 right-5 text-[#FAF6F0]">
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E5BE8E]">
                          Personal Brand Monograph
                        </div>
                        <div className="mt-1 font-serif text-3xl sm:text-4xl font-semibold leading-none">
                          {HERO_CONTENT.name}
                        </div>
                        <div className="text-xs text-[#E2DAD0] mt-1.5 flex items-center gap-2">
                          <span>Brand Manager — Nature</span>
                          <span className="text-[#D4A977]">•</span>
                          <span>Karachi</span>
                        </div>
                      </div>
                    </div>

                    {/* Floating 3D Badge Top-Right */}
                    <div className="hidden sm:flex animate-float-3d absolute -top-5 -right-5 items-center gap-2.5 rounded-2xl bg-[var(--bg-card-solid)]/95 backdrop-blur-xl border border-[var(--border-strong)] px-4 py-3 shadow-2xl">
                      <Orbit className="h-4 w-4 text-[var(--accent-gold)]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Live 3D Stage
                        </div>
                        <div className="text-xs font-semibold text-[var(--text-primary)]">
                          Brand &amp; Growth Strategy
                        </div>
                      </div>
                    </div>

                    {/* Floating 3D Badge Bottom-Left */}
                    <div className="hidden sm:flex animate-float-3d-delayed absolute -bottom-5 -left-5 items-center gap-3 rounded-2xl bg-[#0E0D0B] text-[#FAF6F0] px-4.5 py-3 shadow-2xl border border-[#D4A977]/35">
                      <div className="font-serif text-3xl font-semibold text-[#E5BE8E]">13+</div>
                      <div className="leading-tight">
                        <div className="text-xs font-semibold">Major Activations</div>
                        <div className="text-[10px] text-[#B8AEA2]">
                          Governor House &amp; Expos
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>

          {/* Executive Impact Metrics Bar */}
          <Reveal delay={120}>
            <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {HERO_METRICS.map((metric) => (
                <Tilt3DCard key={metric.label} maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                  <div className="h-full rounded-2xl bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-5 sm:p-6 transition-colors">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold text-gold-gradient">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">{metric.sub}</div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Infinite Editorial Brand & Activation Ticker */}
        <div className="mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 py-4 overflow-hidden">
          <div className="animate-marquee-slow flex items-center gap-10">
            {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 shrink-0 font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2 — ABOUT ME
      =================================================================== */}
      <section id="about" className="py-24 sm:py-32 bg-[var(--bg-primary)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Columns */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  <span>01 / About Me</span>
                  <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                </div>

                <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.06] tracking-tight text-[var(--text-primary)]">
                  Where Creative Vision Meets{' '}
                  <span className="italic text-gold-gradient">Disciplined Execution.</span>
                </h2>

                <div className="mt-8 rounded-3xl bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-strong)] p-6 sm:p-7 shadow-[var(--shadow-luxe)]">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    Executive Philosophy
                  </div>
                  <p className="mt-3 font-serif text-xl sm:text-2xl italic text-[var(--text-primary)] leading-snug">
                    &ldquo;Turning brand opportunities into lasting identities, meaningful partnerships, and measurable on-ground impact.&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right 7 Columns */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="space-y-5 text-base sm:text-lg leading-[1.78] text-[var(--text-secondary)]">
                  <p>{ABOUT_CONTENT.lead}</p>
                  <p>{ABOUT_CONTENT.journey}</p>
                </div>

                {/* 4 3D Tilt Pillars */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT_CONTENT.pillars.map((pillar) => (
                    <Tilt3DCard
                      key={pillar.number}
                      maxTilt={6}
                      glareOpacity={0.16}
                      className="rounded-2xl"
                    >
                      <div className="h-full rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-6 transition-colors">
                        <span className="inline-block font-mono text-xs font-semibold text-[var(--accent-gold)] bg-[var(--bg-pill)] px-2.5 py-1 rounded-md border border-[var(--border-strong)]">
                          {pillar.number}
                        </span>
                        <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {pillar.detail}
                        </p>
                      </div>
                    </Tilt3DCard>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 3 — PROFESSIONAL EXPERIENCE (WITH INTERACTIVE DOMAIN FILTER)
      =================================================================== */}
      <section
        id="experience"
        className="py-28 sm:py-36 bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  <span>02 / Career Trajectory</span>
                  <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                </div>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)]">
                  Professional <span className="italic text-gold-gradient">Experience</span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Hands-on leadership across consumer brand management, campaign execution, partnership activations, and operational governance.
              </p>
            </div>
          </Reveal>

          {/* Current Flagship Role: Brand Manager — Nature */}
          <Reveal delay={80}>
            <div className="mt-12 rounded-3xl bg-[var(--bg-card)] backdrop-blur-xl border border-[var(--border-strong)] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-luxe)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-pill)] border border-[var(--border-strong)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-gold)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {EXPERIENCE_CONTENT.currentRole.badge}
                  </div>
                  <h3 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)]">
                    {EXPERIENCE_CONTENT.currentRole.title} —{' '}
                    <span className="italic text-gold-gradient">
                      {EXPERIENCE_CONTENT.currentRole.company}
                    </span>
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  {EXPERIENCE_CONTENT.currentRole.summary}
                </p>
              </div>

              {/* Interactive Responsibility Focus Filter */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Key Responsibilities
                </div>
                <div className="flex flex-wrap gap-2">
                  {RESPONSIBILITY_FILTERS.map((tab) => {
                    const active = respFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRespFilter(tab.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-gold)] text-[#0B0A09] font-semibold'
                            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {EXPERIENCE_CONTENT.currentRole.responsibilities.map((resp, idx) => {
                  const visible = activeRespIndices.includes(idx);
                  if (!visible) return null;
                  return (
                    <div
                      key={resp}
                      className="flex items-start gap-3.5 rounded-2xl bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] px-4.5 py-4 transition-all"
                    >
                      <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium text-[var(--text-primary)] leading-snug">
                        {resp}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Previous Experience Card */}
          <Reveal delay={140}>
            <div className="mt-8 rounded-3xl bg-[var(--bg-primary)]/80 border border-[var(--border-subtle)] p-6 sm:p-9 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    {EXPERIENCE_CONTENT.previousExperience.badge}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                    {EXPERIENCE_CONTENT.previousExperience.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {EXPERIENCE_CONTENT.previousExperience.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {EXPERIENCE_CONTENT.previousExperience.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-4"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-gold)] mt-0.5" />
                      <span className="text-sm text-[var(--text-primary)] font-medium leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4 — MY PORTFOLIO: BRANDS & PROJECTS (MULTI-LAYER 3D CARDS)
      =================================================================== */}
      <section id="portfolio" className="py-28 sm:py-36 bg-[var(--bg-primary)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  <span>03 / Selected Work</span>
                  <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                  <span>04 Signature Brands</span>
                </div>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)]">
                  My Portfolio —{' '}
                  <span className="italic text-gold-gradient">Brands &amp; Projects</span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Select any 3D brand card to launch the executive case study lookbook with strategic deliverables.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {BRAND_PROJECTS.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index * 85}
                className={index % 2 === 1 ? 'md:mt-14' : ''}
              >
                <Tilt3DCard
                  maxTilt={8}
                  glareOpacity={0.22}
                  onClick={() => setActiveBrandModal(project)}
                  className="group cursor-pointer rounded-3xl"
                >
                  <article className="rounded-3xl bg-[var(--bg-card)] backdrop-blur-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] overflow-hidden shadow-[var(--shadow-luxe)] transition-all">
                    {/* 4:4.2 Editorial Campaign Frame */}
                    <div className="relative aspect-[4/4.2] overflow-hidden bg-[#181512]">
                      <img
                        src={images[project.imageKey]}
                        alt={`${project.name} — ${project.subtitle}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/80 via-[#0B0A09]/15 to-transparent" />

                      {/* 3D Floating Top Badges */}
                      <div className="translate-z-24 absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#0B0A09]/80 backdrop-blur-md px-3.5 py-1.5 font-mono text-xs font-semibold text-[#E5BE8E] border border-[#D4A977]/35">
                          {project.index}
                        </span>
                        <span className="rounded-full bg-[#0B0A09]/75 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-medium text-[#FAF6F0] border border-white/15">
                          {project.category}
                        </span>
                      </div>

                      {/* 3D Floating Action Orb */}
                      <div className="translate-z-40 absolute bottom-5 right-5">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-gold)] text-[#0B0A09] shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="translate-z-24 absolute bottom-5 left-6">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5BE8E]">
                          View Case Study
                        </span>
                      </div>
                    </div>

                    {/* Brand Copy */}
                    <div className="p-7 sm:p-8">
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                        {project.subtitle}
                      </div>
                      <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                        {project.deliverables.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 5 — EVENTS & BRAND ACTIVATIONS (13 EVENTS + 8 STEPS)
      =================================================================== */}
      <EventsShowcaseSection images={images} />

      {/* ===================================================================
          SECTIONS 6 & 7 — SKILLS (WITH 3D SPHERE) + EDUCATION & CERTIFICATIONS
      =================================================================== */}
      <section id="skills" className="py-28 sm:py-36 bg-[var(--bg-primary)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  <span>05 / Capabilities &amp; 3D Constellation</span>
                  <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                </div>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)]">
                  Skills &amp; <span className="italic text-gold-gradient">Expertise</span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Explore the interactive 3D competency sphere or hover any skill below to inspect strategic and creative capabilities.
              </p>
            </div>
          </Reveal>

          {/* 3D Spherical Constellation + Structured Professional & Creative Cards */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 5 Cols: Interactive 3D Skill Orbit Sphere */}
            <Reveal delay={60} className="lg:col-span-5">
              <SkillsOrbit3D
                professionalSkills={SKILLS_CONTENT.professional}
                creativeSkills={SKILLS_CONTENT.creative}
                activeSkill={hoveredSkill}
                onHoverSkill={setHoveredSkill}
              />
            </Reveal>

            {/* Right 7 Cols: Professional + Creative Skill Matrices */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Professional Skills */}
              <Reveal delay={100}>
                <div className="rounded-3xl bg-[var(--bg-card)] backdrop-blur-xl border border-[var(--border-subtle)] p-6 sm:p-8 shadow-[var(--shadow-luxe)]">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <Layers className="h-5 w-5 text-[var(--accent-gold)]" />
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                        Professional Skills
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {SKILLS_CONTENT.professional.length} Core Areas
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {SKILLS_CONTENT.professional.map((skill) => {
                      const active = hoveredSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                            active
                              ? 'bg-[var(--accent-gold)] text-[#0B0A09] font-semibold border-[var(--accent-gold)] shadow-md'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              {/* Creative Skills */}
              <Reveal delay={150}>
                <div className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="h-5 w-5 text-[var(--accent-gold)]" />
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                        Creative Skills
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--accent-gold)]">
                      0{SKILLS_CONTENT.creative.length} Creative Pillars
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SKILLS_CONTENT.creative.map((skill, i) => {
                      const active = hoveredSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                            active
                              ? 'bg-[var(--accent-gold)] text-[#0B0A09] border-[var(--accent-gold)]'
                              : 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          <span>{skill}</span>
                          <span
                            className={`font-mono text-[11px] ${
                              active ? 'text-[#0B0A09]' : 'text-[var(--accent-gold)]'
                            }`}
                          >
                            0{i + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* SECTION 7 — EDUCATION & CERTIFICATIONS */}
          <Reveal delay={170}>
            <div className="mt-28 pt-16 border-t border-[var(--border-subtle)]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                    <span>06 / Credentials &amp; Learning</span>
                    <span className="h-px w-10 bg-[var(--accent-gold)]/45" />
                  </div>
                  <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
                    Education &amp;{' '}
                    <span className="italic text-gold-gradient">Certifications</span>
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  <GraduationCap className="h-4 w-4 text-[var(--accent-gold)]" />
                  Academic &amp; Digital Growth
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-xl overflow-hidden shadow-[var(--shadow-luxe)]">
                {EDUCATION_CERTIFICATIONS.map((item) => (
                  <div
                    key={item.code}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center px-6 sm:px-8 py-6 hover:bg-[var(--bg-secondary)]/75 transition-colors"
                  >
                    <div className="md:col-span-5 flex items-center gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] font-mono text-xs font-semibold text-[var(--accent-gold)]">
                        {item.code}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="md:col-span-3">
                      <span className="inline-block rounded-full bg-[var(--bg-pill)] border border-[var(--border-strong)] px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-gold)]">
                        {item.category}
                      </span>
                    </div>
                    <p className="md:col-span-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          SECTIONS 8 & 9 — BEYOND WORK, CONTACT ME & LUXURY FOOTER
      =================================================================== */}
      <BeyondAndContactSection
        images={images}
        contact={contact}
        onOpenStudio={() => setStudioOpen(true)}
      />

      {/* BRAND CASE STUDY LOOKBOOK MODAL */}
      <BrandCaseStudyModal
        project={activeBrandModal}
        allProjects={BRAND_PROJECTS}
        onSelectProject={(proj) => setActiveBrandModal(proj)}
        imageUrl={activeBrandModal ? images[activeBrandModal.imageKey] : ''}
        onClose={() => setActiveBrandModal(null)}
      />

      {/* CUSTOMIZE PHOTOS & CONTACT LINKS DRAWER */}
      <CustomizeStudioDrawer
        isOpen={studioOpen}
        onClose={() => setStudioOpen(false)}
        images={images}
        onUpdateImage={handleUpdateImage}
        onResetAllImages={handleResetAllImages}
        contact={contact}
        onUpdateContact={handleUpdateContact}
      />
    </div>
  );
}

export default App;
