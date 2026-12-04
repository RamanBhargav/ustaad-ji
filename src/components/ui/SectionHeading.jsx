import React from 'react';
import { OrnamentalDivider } from './Ornament';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = true,
  className = '',
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto';
  const dividerClass = align === 'left' ? 'w-48 my-4' : 'w-full max-w-xs mx-auto my-4';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#EFCF78] mb-2">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif font-bold tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)] ${
          light ? 'text-gold-metallic' : 'text-[#2B150C]'
        }`}
      >
        {title}
      </h2>
      <OrnamentalDivider className={dividerClass} />
      {subtitle && (
        <p
          className={`font-sans text-base sm:text-lg leading-relaxed mt-3 ${
            light ? 'text-[#FFF1D4]/90' : 'text-[#3A1E11]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
