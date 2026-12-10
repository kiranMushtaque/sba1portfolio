import React, { useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BrandProject } from '../data/portfolioData';

interface BrandCaseStudyModalProps {
  project: BrandProject | null;
  allProjects: BrandProject[];
  onSelectProject: (project: BrandProject) => void;
  imageUrl: string;
  onClose: () => void;
}

export const BrandCaseStudyModal: React.FC<BrandCaseStudyModalProps> = ({
  project,
  allProjects,
  onSelectProject,
  imageUrl,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const next = allProjects[(idx + 1) % allProjects.length];
        onSelectProject(next);
      }
      if (e.key === 'ArrowLeft') {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
        onSelectProject(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, allProjects, onSelectProject, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-lg"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[var(--bg-card-solid)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 hover:bg-[var(--accent-gold)] hover:text-[#0B0A09] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="md:col-span-5 relative min-h-[300px] md:min-h-full overflow-hidden bg-[#12100E]">
          <img
            src={imageUrl}
            alt={project.name}
            className="h-full w-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-[#FAF6F0]">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5BE8E]">
              Brand Case Study {project.index} / 0{allProjects.length}
            </span>
            <h4 className="mt-1 font-serif text-2xl font-medium">{project.name}</h4>
            <p className="mt-0.5 text-xs text-[#D5CCC0]">{project.subtitle}</p>
          </div>
        </div>

        {/* Right Strategy Content */}
        <div className="md:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3.5 py-1 text-xs font-medium tracking-wide text-[var(--accent-gold)]">
              <Sparkles className="h-3.5 w-3.5" />
              {project.category}
            </div>

            <h3
              id="case-study-title"
              className="mt-4 font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {project.name}
            </h3>

            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

            <div className="mt-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                Strategic Positioning &amp; Impact
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.strategicFocus}
              </p>
            </div>

            <div className="mt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3">
                Core Deliverables &amp; Execution
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] px-3.5 py-3 text-xs sm:text-sm text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-gold)] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                {prevProject.name}
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                {nextProject.name}
                <ChevronRight className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              </button>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0A09] hover:opacity-90 transition-opacity"
            >
              Collaborate
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
