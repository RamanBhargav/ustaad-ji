import React from 'react';

export function GoldButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  target,
  rel,
  ariaLabel,
  type = 'button',
}) {
  const base =
    'inline-flex items-center justify-center gap-2.5 font-sans font-semibold rounded-xl transition-all duration-200 focus-gold cursor-pointer select-none min-h-[48px]';

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-3.5 text-base sm:text-lg',
  };

  const variants = {
    primary:
      'bg-gradient-to-b from-[#F5DA8D] via-[#EFCF78] to-[#D4A449] text-[#04382B] shadow-[0_8px_20px_-6px_rgba(239,207,120,0.45)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(239,207,120,0.6)] active:translate-y-0',
    secondary:
      'border-2 border-[#D4A449] bg-[#02261D]/60 text-[#FFF1D4] hover:bg-[#D4A449]/15 hover:border-[#EFCF78] hover:-translate-y-0.5 active:translate-y-0',
    dark:
      'bg-[#04382B] text-[#EFCF78] border border-[#D4A449]/60 hover:bg-[#02261D] hover:-translate-y-0.5 shadow-md',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
