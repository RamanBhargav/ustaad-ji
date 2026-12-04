import React from 'react';

export function IconBadge({ icon: Icon, size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-[#04382B] border-2 border-[#D4A449] text-[#EFCF78] shadow-[0_4px_12px_rgba(2,24,18,0.28)] shrink-0 ${sizes[size]} ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-1 rounded-full border border-[#EFCF78]/30 pointer-events-none" />
      <Icon className={iconSizes[size]} strokeWidth={1.8} />
    </div>
  );
}
