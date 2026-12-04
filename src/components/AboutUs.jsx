import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ImageSlot } from './ui/ImageSlot';
import { GoldButton } from './ui/GoldButton';

export function AboutUs() {
  return (
    <section id="about" className="section-pad bg-[#02261D] border-b border-[#D4A449]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Photography Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 order-2 lg:order-1"
        >
          <div className="relative p-2.5 rounded-[20px] border border-[#D4A449]/60 bg-[#04382B] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)]">
            <div className="rounded-[14px] overflow-hidden aspect-[4/3]">
              <ImageSlot
                slot="punjabi-thali"
                alt="Homemade Punjabi tiffin meal with traditional curry, sabzi, rotis, and rice"
                dishName="Homemade Punjabi Tiffin"
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="w-full h-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7 order-1 lg:order-2"
        >
          <SectionHeading
            eyebrow="About Us"
            title="Bringing Authentic Homemade Punjabi Flavours to Your Table."
            align="left"
            className="mb-6"
          />

          <div className="space-y-4 font-sans text-base sm:text-[17px] leading-[1.7] text-[#FFF1D4]/90">
            <p>
              At <strong className="text-[#EFCF78] font-semibold">Ustaad Ji Non-Veg Tiffin</strong>,
              every meal is rooted in a simple homemade philosophy: cook with real ingredients,
              respect traditional Punjabi recipes, and serve honest portions that satisfy like a
              home-cooked family dinner.
            </p>
            <p>
              From slow-simmered chicken, mutton, egg, and fish curries to comforting vegetarian
              homestyle sides, soft rotis, and steamed rice, our rotating two-week menu keeps every
              evening exciting without cutting corners on quality.
            </p>
            <p>
              Whether you choose our 5-day, 6-day, or 7-day monthly subscription, you get
              dependable evening delivery and consistent homemade taste—so you can enjoy real
              Punjabi food without the daily kitchen stress.
            </p>
          </div>

          <div className="mt-7">
            <GoldButton href="#menu" variant="secondary">
              View 2-Week Rotating Menu
            </GoldButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
