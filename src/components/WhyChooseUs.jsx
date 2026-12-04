import React from 'react';
import { motion } from 'framer-motion';
import {
  ChefHat,
  ShieldCheck,
  Scale,
  Flame,
  CalendarDays,
  Wallet,
} from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { CreamCard } from './ui/CreamCard';
import { IconBadge } from './ui/IconBadge';
import { CrownFlourish } from './ui/Ornament';
import { siteConfig } from '../data/siteConfig';

const reasons = [
  {
    title: '100% Homemade Non-Veg Tiffin',
    description:
      'Prepared fresh in a home-style kitchen with care, warmth, and attention to every tiffin box.',
    icon: ChefHat,
  },
  {
    title: 'Quality Ingredients',
    description:
      'Real spices, fresh produce, and carefully sourced meats—never watered-down gravies or shortcuts.',
    icon: ShieldCheck,
  },
  {
    title: 'Honest Portions',
    description:
      'Generous servings of curry, homestyle sides, 6 rotis (4 on Week 2 Saturday), and rice so you feel truly full.',
    icon: Scale,
  },
  {
    title: 'Authentic Punjabi Flavours',
    description:
      'Slow-cooked masala bases and traditional Punjabi recipes balanced with comforting vegetarian sides.',
    icon: Flame,
  },
  {
    title: 'Weekly Rotating Menu',
    description:
      'A thoughtfully planned 2-week rotation featuring Chicken, Mutton, Egg, Basa Fish, and classic Punjabi favourites.',
    icon: CalendarDays,
  },
  {
    title: 'Convenient Monthly Plans',
    description:
      'Straightforward 5-day, 6-day, and 7-day monthly subscriptions with reliable 6:00 PM – 8:00 PM delivery.',
    icon: Wallet,
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-[#04382B] border-b border-[#D4A449]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Promise"
          title="Why Choose Ustaad Ji"
          subtitle="Real ingredients, generous portions, and authentic Punjabi cooking you can rely on every evening."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <CreamCard hover className="h-full p-6 flex flex-col items-start">
                <IconBadge icon={item.icon} className="mb-4" />
                <h3 className="font-serif font-bold text-xl text-[#2B150C] mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-[#3A1E11]/90">
                  {item.description}
                </p>
              </CreamCard>
            </motion.div>
          ))}
        </div>

        {/* Gold-framed Philosophy Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-12 rounded-[18px] bg-[#02261D] border-2 border-[#D4A449] px-6 py-8 sm:px-10 text-center shadow-[0_14px_34px_-10px_rgba(0,0,0,0.5)]"
        >
          <CrownFlourish className="w-32 h-7 text-[#EFCF78] mx-auto mb-3" />
          <p className="font-serif font-bold text-xl sm:text-2xl text-gold-metallic max-w-3xl mx-auto leading-snug">
            “{siteConfig.tagline}”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
