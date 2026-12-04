import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ClipboardCheck, MessageCircle, Truck } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { IconBadge } from './ui/IconBadge';

const steps = [
  {
    step: '01',
    title: 'Explore Our Menu',
    description: 'Browse our rotating Week 1 and Week 2 Punjabi tiffin dishes.',
    icon: BookOpen,
  },
  {
    step: '02',
    title: 'Choose Your Monthly Plan',
    description: 'Pick the 5-Day, 6-Day, or 7-Day monthly subscription that fits your week.',
    icon: ClipboardCheck,
  },
  {
    step: '03',
    title: 'Contact Us on WhatsApp',
    description: 'Message or call 782-882-9492 to confirm your plan and start date.',
    icon: MessageCircle,
  },
  {
    step: '04',
    title: 'Enjoy Homemade Tiffin Meals',
    description: 'Receive fresh, hot homemade Punjabi meals between 6:00 PM – 8:00 PM.',
    icon: Truck,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-[#02261D] border-b border-[#D4A449]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Simple Process"
          title="How It Works"
          subtitle="Four straightforward steps to enjoy homemade Punjabi non-veg tiffin meals."
          className="mb-14"
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Ornamental Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-[#D4A449]/60 to-transparent"
          />

          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 mb-4">
                <IconBadge icon={item.icon} size="lg" />
                <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[#EFCF78] text-[#04382B] font-sans text-[11px] font-bold shadow">
                  {item.step}
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#FFF1D4] mb-2">
                {item.title}
              </h3>
              <p className="font-sans text-sm sm:text-[15px] text-[#FFF1D4]/80 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
