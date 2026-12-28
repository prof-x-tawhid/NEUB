import React from 'react';

interface BrandMarkProps {
  className?: string;
  light?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-10 h-10', light = false }) => {
  const strokePrimary = light ? '#FFFFFF' : '#0B1F3A';
  const accentGold = '#C59B27';
  const fillShield = light ? '#132E54' : '#0B1F3A';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4L56 12V31C56 45.8 45.6 56.2 32 60C18.4 56.2 8 45.8 8 31V12L32 4Z"
        fill={fillShield}
        stroke={accentGold}
        strokeWidth="2.2"
      />
      <path
        d="M32 9L51 15.5V30.8C51 42.6 42.6 51.1 32 54.4C21.4 51.1 13 42.6 13 30.8V15.5L32 9Z"
        stroke={light ? 'rgba(255,255,255,0.22)' : 'rgba(216,180,74,0.45)'}
        strokeWidth="1"
      />
      {/* Open Book Motif representing Scholarship */}
      <path
        d="M19 25C23 23.2 27.5 23.5 32 26C36.5 23.5 41 23.2 45 25V40C41 38.2 36.5 38.5 32 41C27.5 38.5 23 38.2 19 40V25Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="32" y1="26" x2="32" y2="41" stroke={accentGold} strokeWidth="2" />
      {/* Rising Star / Innovation Crest */}
      <path
        d="M32 14L33.9 18.6L38.8 19L35 22.2L36.2 27L32 24.4L27.8 27L29 22.2L25.2 19L30.1 18.6L32 14Z"
        fill={accentGold}
      />
      <path
        d="M20 46H44"
        stroke={strokePrimary === '#FFFFFF' ? accentGold : '#D8B44A'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
