import React from 'react';

export const HollySprigIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className="shrink-0"
  >
    <path
      d="M4 15c2-5 6-8 10-8-1 4-4 8-10 8ZM11 17c2-4 5-6 9-6-1 4-4 6-9 6Z"
      fill="#1b5a46"
      stroke="#bfe8d9"
      strokeWidth="1.2"
      vectorEffect="non-scaling-stroke"
    />
    <circle cx="10" cy="14" r="2.2" fill="#c93d3d" />
    <circle cx="13.5" cy="11.5" r="2" fill="#a82027" />
    <circle cx="13.5" cy="15.5" r="1.9" fill="#c93d3d" />
  </svg>
);

export const ChristmasCornerOrnament: React.FC<{ side: 'esq' | 'dir' }> = ({ side }) => (
  <div className={`natal-canto natal-canto--${side}`} aria-hidden="true">
    <svg width="68" height="68" viewBox="0 0 72 72" fill="none" className="shrink-0">
      <path
        d={side === 'esq' ? 'M6 8c16 2 30 12 42 28M10 18c12-2 24 2 34 10' : 'M66 8C50 10 36 20 24 36M62 18c-12-2-24 2-34 10'}
        stroke="#1b5a46"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={side === 'esq' ? 28 : 44}
        y1="14"
        x2={side === 'esq' ? 28 : 44}
        y2="34"
        stroke="#edd6a6"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={side === 'esq' ? 28 : 44} cy="42" r="9.5" fill="#8b1e24" stroke="#edd6a6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <circle cx={side === 'esq' ? 25 : 41} cy="39" r="2.4" fill="#f7c5c7" opacity="0.7" />
      <circle cx={side === 'esq' ? 16 : 56} cy="16" r="3" fill="#c99a4e" />
      <circle cx={side === 'esq' ? 21 : 51} cy="20" r="2.6" fill="#d93842" />
    </svg>
  </div>
);

export const ChristmasGarlandHeader: React.FC = () => (
  <div className="natal-guirlanda" aria-hidden="true">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M12 2v20M4.5 7l15 10M19.5 7l-15 10" stroke="#1b5a46" strokeWidth="1.8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx="12" cy="12" r="2.5" fill="#c99a4e" />
    </svg>
    <span className="natal-chip">
      <HollySprigIcon size={15} />
      Edição de Natal 2026
    </span>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M9 7a4 4 0 0 1 8 0v11" stroke="#8b1e24" strokeWidth="3.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M17 11l-4 1M17 15l-4 1" stroke="#fffdf9" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  </div>
);
