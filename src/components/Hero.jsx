import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { GoldButton } from './ui/GoldButton';
import { CrownFlourish, CornerFiligree, JaaliPatternOverlay } from './ui/Ornament';
import { ImageSlot } from './ui/ImageSlot';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-emerald-radial pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#D4A449]/30"
    >
      <JaaliPatternOverlay />
      <CornerFiligree position="top-left" />
      <CornerFiligree position="top-right" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Brand & Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02261D]/80 border border-[#D4A449]/60 text-[#EFCF78] font-sans text-xs sm:text-sm font-semibold tracking-wide mb-5">
            <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{siteConfig.badgeText}</span>
          </div>

          <div className="mb-3">
            <CrownFlourish className="w-36 h-8 text-[#EFCF78]/90 mb-1" />
            <p className="font-display font-bold text-sm sm:text-base tracking-[0.22em] text-[#EFCF78]">
              {siteConfig.shortName} {siteConfig.subBrand}
            </p>
          </div>

          <h1 className="font-serif font-bold text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.1] tracking-tight text-gold-metallic mb-5">
            Authentic Homemade Punjabi Meals, Delivered with Love.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#FFF1D4]/90 leading-relaxed max-w-xl mb-8">
            Enjoy delicious homemade non-vegetarian meals prepared with quality ingredients,
            generous portions and authentic flavours.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <GoldButton href="#menu" variant="primary" size="lg">
              <span>Explore Weekly Menu</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </GoldButton>

            <GoldButton href="#plans" variant="secondary" size="lg">
              <span>Book Tiffin Now</span>
            </GoldButton>
          </div>

          {/* Quick Trust Strip from Poster */}
          <div className="mt-8 pt-6 border-t border-[#D4A449]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-sans text-[#FFF1D4]/85">
            <a
              href={siteConfig.phoneTel}
              className="inline-flex items-center gap-2 hover:text-[#EFCF78] transition-colors focus-gold rounded"
            >
              <Phone className="w-4 h-4 text-[#EFCF78]" aria-hidden="true" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <span className="text-[#D4A449]/50" aria-hidden="true">
              |
            </span>
            <span>Delivery: {siteConfig.deliveryWindow}</span>
          </div>
        </motion.div>

        {/* Right Column: Layered Food Photography inside Ornamental Punjabi Arch Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="relative max-w-md mx-auto">
            {/* Outer Arch Gold Frame */}
            <div className="relative rounded-t-[180px] rounded-b-[24px] p-3 bg-gradient-to-b from-[#EFCF78]/40 via-[#D4A449]/20 to-[#02261D]/60 border-2 border-[#D4A449] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
              <div className="relative rounded-t-[168px] rounded-b-[16px] overflow-hidden border border-[#EFCF78]/50 aspect-[4/5]">
                <ImageSlot
                  slot="hero-thali"
                  alt="Authentic Punjabi Non-Veg Thali with chicken curry, whole wheat rotis, and basmati rice"
                  dishName="Royal Punjabi Non-Veg Thali"
                  width={800}
                  height={1000}
                  sizes="(max-width: 1024px) 90vw, 440px"
                  eager={true}
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Subtle Floating Caption Pill */}
            <div className="mt-4 mx-auto w-fit px-4 py-2 rounded-full bg-[#02261D]/90 border border-[#D4A449]/60 text-xs sm:text-sm font-sans text-[#FFF1D4] shadow-md">
              Freshly Cooked Daily • Honest Portions
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
