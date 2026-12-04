import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { weeklyMenu } from '../data/menu';
import { SectionHeading } from './ui/SectionHeading';
import { CreamCard } from './ui/CreamCard';
import { ImageSlot } from './ui/ImageSlot';
import { JaaliPatternOverlay } from './ui/Ornament';

const WEEK_FILTERS = [
  { id: 'all', label: 'Both Weeks (14 Days)' },
  { id: 'week-1', label: 'Week 1' },
  { id: 'week-2', label: 'Week 2' },
];

export function WeeklyMenu() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleWeeks =
    activeFilter === 'all'
      ? weeklyMenu
      : weeklyMenu.filter((w) => `week-${w.week}` === activeFilter);

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % WEEK_FILTERS.length;
      setActiveFilter(WEEK_FILTERS[next].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + WEEK_FILTERS.length) % WEEK_FILTERS.length;
      setActiveFilter(WEEK_FILTERS[prev].id);
    }
  };

  return (
    <section
      id="menu"
      className="relative section-pad bg-[#04382B] border-b border-[#D4A449]/30 overflow-hidden"
    >
      <JaaliPatternOverlay />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="2-Week Rotating Menu"
          title="Weekly Tiffin Menu"
          subtitle="Freshly cooked daily non-veg curries, homestyle vegetarian sides, soft rotis, and steamed rice."
          className="mb-8"
        />

        {/* Accessible Week Switcher (Keyboard + Touch, both weeks always reachable) */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Weekly menu filter"
            className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-[#02261D] border border-[#D4A449]/50 shadow-inner"
          >
            {WEEK_FILTERS.map((tab, idx) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveFilter(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`min-h-[44px] px-5 py-2 rounded-xl font-sans text-sm font-semibold transition-all cursor-pointer focus-gold ${
                    selected
                      ? 'bg-gradient-to-b from-[#F5DA8D] to-[#D4A449] text-[#04382B] shadow'
                      : 'text-[#FFF1D4]/85 hover:text-[#EFCF78] hover:bg-[#04382B]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Week Blocks */}
        <div className="space-y-14">
          {visibleWeeks.map((weekBlock) => (
            <div key={weekBlock.week} aria-label={weekBlock.label}>
              {/* Poster-inspired Week Ribbon Header */}
              <div className="flex items-center justify-center mb-8">
                <div className="inline-flex items-center gap-4 px-8 py-2.5 rounded-full bg-[#02261D] border-2 border-[#D4A449] shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
                  <span className="w-2 h-2 rotate-45 bg-[#EFCF78]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[0.14em] text-gold-metallic">
                    {weekBlock.label}
                  </h3>
                  <span className="w-2 h-2 rotate-45 bg-[#EFCF78]" aria-hidden="true" />
                </div>
              </div>

              {/* Day Cards Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch w-full mx-auto">
                {weekBlock.days.map((item) => (
                  <CreamCard
                    key={`${weekBlock.week}-${item.day}`}
                    as="article"
                    hover
                    className="h-full flex flex-col overflow-hidden"
                  >
                    {/* Fixed-height Dish Photo Container */}
                    <div className="w-full h-[200px] shrink-0 border-b border-[#D4A449]/40 overflow-hidden">
                      <ImageSlot
                        slot={item.image}
                        alt={`${item.main} with ${item.side}`}
                        dishName={item.main}
                        width={480}
                        height={200}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 280px"
                        className="w-full h-full"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="mb-4">
                        {/* Day Name (gold/bronze serif) */}
                        <p className="font-display font-bold text-sm tracking-[0.12em] uppercase text-[#8B5A18] mb-2">
                          {item.day}
                        </p>

                        {/* Main Dish (largest) */}
                        <h4 className="font-serif font-bold text-xl text-[#2B150C] leading-snug">
                          {item.main}
                        </h4>

                        {/* Secondary Dish */}
                        <p className="font-sans text-[15px] font-medium text-[#3A1E11]/90 mt-1.5">
                          {item.side}
                        </p>
                      </div>

                      {/* Quantity Line (omitted for Sunday when quantity is null) */}
                      {item.quantity && (
                        <div className="mt-auto pt-3 border-t border-[#D4A449]/35 flex items-center gap-2 text-sm font-sans font-semibold text-[#04382B]">
                          <Utensils className="w-4 h-4 text-[#8B5A18] shrink-0" aria-hidden="true" />
                          <span>{item.quantity}</span>
                        </div>
                      )}
                    </div>
                  </CreamCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
