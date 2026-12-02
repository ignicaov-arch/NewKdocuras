import React from 'react';

interface BrandSealProps {
  size?: number;
  className?: string;
}

export const BrandSeal: React.FC<BrandSealProps> = ({ size = 38, className = 'shrink-0' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <circle cx="32" cy="32" r="30" fill="#a8d8c6" />
    <circle cx="32" cy="32" r="24.5" fill="#fffdf9" />
    <circle
      cx="32"
      cy="32"
      r="22"
      stroke="#c99a4e"
      strokeWidth="1.2"
      strokeDasharray="2 3"
      vectorEffect="non-scaling-stroke"
    />
    <path
      d="M22 22v20M22 32l8.5-8.5M22 32l9 9.5"
      stroke="#7c1e1e"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <path
      d="M35 23.5h3.5c4.6 0 7.8 3.5 7.8 8.5s-3.2 8.5-7.8 8.5H35v-17Z"
      stroke="#7c1e1e"
      strokeWidth="2.8"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <circle cx="32" cy="14" r="1.7" fill="#8b1e24" />
    <circle cx="32" cy="50" r="1.7" fill="#1b5a46" />
  </svg>
);
