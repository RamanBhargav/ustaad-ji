import React from 'react';

/**
 * Symmetrical Royal Punjabi paisley-scrollwork crest (no stars or sparkles).
 */
export function CrownFlourish({ className = 'w-48 h-10 mx-auto text-[#EFCF78]' }) {
  return (
    <svg
      viewBox="0 0 240 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M120 8 C126 16, 128 24, 120 32 C112 24, 114 16, 120 8 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M120 34 C104 34, 96 20, 82 22 C70 24, 66 36, 78 38 C86 39, 92 32, 86 28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M120 34 C136 34, 144 20, 158 22 C170 24, 174 36, 162 38 C154 39, 148 32, 154 28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 30 C50 28, 36 34, 22 30 C16 28, 12 23, 18 20 C23 18, 28 22, 24 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M174 30 C190 28, 204 34, 218 30 C224 28, 228 23, 222 20 C217 18, 212 22, 216 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="102" cy="18" r="2.2" fill="currentColor" opacity="0.8" />
      <circle cx="138" cy="18" r="2.2" fill="currentColor" opacity="0.8" />
      <circle cx="52" cy="36" r="1.8" fill="currentColor" opacity="0.65" />
      <circle cx="188" cy="36" r="1.8" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

/**
 * Horizontal gold divider with central paisley-diamond medallion (no stars/sparkles).
 */
export function OrnamentalDivider({ className = 'w-full max-w-xs mx-auto my-4' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4A449]/70 to-[#EFCF78]" />
      <svg viewBox="0 0 36 16" className="w-8 h-4 text-[#EFCF78] shrink-0" fill="none">
        <path
          d="M18 2 L24 8 L18 14 L12 8 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="6" cy="8" r="1.6" fill="currentColor" opacity="0.8" />
        <circle cx="30" cy="8" r="1.6" fill="currentColor" opacity="0.8" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4A449]/70 to-[#EFCF78]" />
    </div>
  );
}

const CORNER_POS_CLASSES = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0 scale-x-[-1]',
  'bottom-left': 'bottom-0 left-0 scale-y-[-1]',
  'bottom-right': 'bottom-0 right-0 scale-[-1]',
};

/**
 * Subtle corner mandala/arch filigree inspired by the poster corners.
 */
export function CornerFiligree({ position = 'top-left', className = '' }) {
  const posClasses = CORNER_POS_CLASSES[position];

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute w-36 h-36 md:w-52 md:h-52 text-[#D4A449]/15 ${posClasses} ${className}`}
      aria-hidden="true"
    >
      <path d="M0 0 L160 0 C110 20, 20 110, 0 160 Z" stroke="currentColor" strokeWidth="1" />
      <path
        d="M0 110 C45 105, 105 45, 110 0"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path
        d="M0 72 C32 68, 68 32, 72 0"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M22 22 C36 22, 46 32, 46 46 C32 46, 22 36, 22 22 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="62" cy="18" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="18" cy="62" r="3" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

/**
 * Subtle repeating jaali/arch background pattern overlay.
 */
export function JaaliPatternOverlay({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 opacity-[0.045] ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 4 C42 14, 52 24, 52 36 C52 48, 42 56, 30 56 C18 56, 8 48, 8 36 C8 24, 18 14, 30 4 Z' fill='none' stroke='%23EFCF78' stroke-width='1'/%3E%3Ccircle cx='30' cy='34' r='4' fill='none' stroke='%23EFCF78' stroke-width='0.8'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px',
      }}
    />
  );
}
