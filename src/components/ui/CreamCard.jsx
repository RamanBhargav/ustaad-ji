import React from 'react';

export function CreamCard({ children, className = '', hover = false, as: Component = 'div' }) {
  return (
    <Component
      className={`relative rounded-[16px] bg-gradient-to-b from-[#FBF4E4] to-[#EDDFC2] text-[#2B150C] border border-[#D4A449]/75 shadow-[0_10px_28px_-8px_rgba(2,24,18,0.35)] ${
        hover
          ? 'transition-all duration-200 hover:-translate-y-1 hover:border-[#EFCF78] hover:shadow-[0_16px_36px_-10px_rgba(2,24,18,0.5)]'
          : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
}
