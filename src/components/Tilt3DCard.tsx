import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  onClick?: () => void;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 8.5,
  glareOpacity = 0.2,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
  });
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({
    opacity: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;

    setStyle({
      transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.014, 1.014, 1.014)`,
      transition: 'transform 85ms ease-out',
    });

    setGlareStyle({
      opacity: glareOpacity,
      background: `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(245, 224, 195, 0.72) 0%, rgba(212, 169, 119, 0.18) 38%, transparent 72%)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 420ms ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`preserve-3d relative ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        style={glareStyle}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
      />
    </div>
  );
};
