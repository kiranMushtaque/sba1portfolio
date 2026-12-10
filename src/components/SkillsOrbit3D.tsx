import React, { useEffect, useRef, useState } from 'react';
import { Orbit } from 'lucide-react';

interface SkillNode {
  label: string;
  group: 'professional' | 'creative';
  baseX: number;
  baseY: number;
  baseZ: number;
}

interface SkillsOrbit3DProps {
  professionalSkills: string[];
  creativeSkills: string[];
  activeSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
}

export const SkillsOrbit3D: React.FC<SkillsOrbit3DProps> = ({
  professionalSkills,
  creativeSkills,
  activeSkill,
  onHoverSkill,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isInteracting, setIsInteracting] = useState(false);

  const nodes: SkillNode[] = React.useMemo(() => {
    const combined: { label: string; group: 'professional' | 'creative' }[] = [
      ...professionalSkills.map((s) => ({ label: s, group: 'professional' as const })),
      ...creativeSkills.map((s) => ({ label: s, group: 'creative' as const })),
    ];

    const total = combined.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return combined.map((item, i) => {
      const y = 1 - (i / (total - 1)) * 2; // 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      return {
        ...item,
        baseX: x,
        baseY: y,
        baseZ: z,
      };
    });
  }, [professionalSkills, creativeSkills]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let angleY = 0.3;
    let angleX = 0.18;
    let velY = 0.0042;
    let velX = 0.0014;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      if (Math.abs(dx) <= 1.15 && Math.abs(dy) <= 1.15) {
        velY = dx * 0.016;
        velX = -dy * 0.012;
      }
    };

    const handleMouseLeave = () => {
      velY = 0.0042;
      velX = 0.0014;
    };

    stage.addEventListener('mousemove', handleMouseMove, { passive: true });
    stage.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      if (!prefersReducedMotion) {
        angleY += velY;
        angleX += velX;
      }

      const rect = stage.getBoundingClientRect();
      const radius = Math.min(rect.width, rect.height) * 0.36;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      nodes.forEach((node, index) => {
        const el = itemRefs.current[index];
        if (!el) return;

        // Rotate around X
        const y1 = node.baseY * cosX - node.baseZ * sinX;
        const z1 = node.baseY * sinX + node.baseZ * cosX;

        // Rotate around Y
        const x2 = node.baseX * cosY + z1 * sinY;
        const z2 = -node.baseX * sinY + z1 * cosY;

        const perspective = 3.1 / (3.1 - z2);
        const px = x2 * radius * perspective;
        const py = y1 * radius * perspective;

        const scale = Math.max(0.64, Math.min(1.16, (z2 + 1.55) / 2.2));
        const opacity = Math.max(0.28, Math.min(1, (z2 + 1.35) / 2.1));
        const zIndex = Math.round((z2 + 2) * 100);

        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${py.toFixed(
          1
        )}px, 0px) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(zIndex);
      });
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [nodes]);

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => {
        setIsInteracting(false);
        onHoverSkill(null);
      }}
      className="relative h-[400px] sm:h-[450px] w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-xl overflow-hidden flex items-center justify-center select-none shadow-[var(--shadow-luxe)]"
    >
      {/* Decorative Orbital Rings SVG */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.24" />
            <stop offset="70%" stopColor="var(--accent-gold)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="165" fill="url(#orbitGlow)" />
        <ellipse
          cx="200"
          cy="200"
          rx="155"
          ry="68"
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          transform="rotate(-24 200 200)"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="150"
          ry="64"
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="0.65"
          opacity="0.6"
          transform="rotate(36 200 200)"
        />
        <circle
          cx="200"
          cy="200"
          r="125"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="0.6"
        />
      </svg>

      {/* Center Core Monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 shadow-lg"
      >
        <span className="font-serif text-xl font-semibold italic text-[var(--accent-gold)]">
          SS
        </span>
      </div>

      {/* Top Left Status Pill */}
      <div className="pointer-events-none absolute top-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-gold)]">
        <Orbit className={`h-3.5 w-3.5 ${isInteracting ? 'animate-spin' : ''}`} />
        3D Interactive Skill Sphere
      </div>

      {/* Legend Bottom */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
            Professional (11)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full border border-[var(--accent-gold)] bg-transparent" />
            Creative (06)
          </span>
        </div>
        <span className="hidden sm:inline">Move cursor to orbit</span>
      </div>

      {/* 3D Projected Skill Nodes */}
      <div className="relative h-0 w-0">
        {nodes.map((node, i) => {
          const isHighlighted = activeSkill === node.label;
          const isCreative = node.group === 'creative';
          return (
            <button
              key={node.label}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              onMouseEnter={() => onHoverSkill(node.label)}
              onClick={() => onHoverSkill(node.label)}
              className={`absolute left-0 top-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                isHighlighted
                  ? 'bg-[var(--accent-gold)] text-[#0B0A09] font-semibold shadow-[0_0_24px_rgba(212,169,119,0.55)] border border-[var(--accent-gold-bright)]'
                  : isCreative
                  ? 'bg-[var(--bg-elevated)]/92 text-[var(--accent-gold)] border border-[var(--border-strong)] hover:border-[var(--accent-gold)]'
                  : 'bg-[var(--bg-elevated)]/90 text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
