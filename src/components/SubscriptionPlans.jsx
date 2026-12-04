import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Calendar, Info } from 'lucide-react';
import { subscriptionPlans, additionalCharges } from '../data/plans';
import { buildPlanWhatsAppUrl } from '../data/siteConfig';
import { SectionHeading } from './ui/SectionHeading';
import { CreamCard } from './ui/CreamCard';
import { GoldButton } from './ui/GoldButton';

export function SubscriptionPlans() {
  return (
    <section id="plans" className="section-pad bg-[#02261D] border-b border-[#D4A449]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Monthly Subscriptions"
          title="Subscription Plans"
          subtitle="Simple, transparent monthly pricing with homemade Punjabi meals every evening."
          className="mb-12"
        />

        {/* Three Cream Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {subscriptionPlans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex"
            >
              <CreamCard
                hover
                className={`w-full p-7 sm:p-8 flex flex-col justify-between text-center ${
                  plan.featured ? 'ring-2 ring-[#EFCF78]' : ''
                }`}
              >
                <div>
                  <p className="font-display font-bold text-lg sm:text-xl tracking-[0.08em] text-[#2B150C]">
                    {plan.name}
                  </p>

                  <div className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm font-sans font-medium text-[#3A1E11]/85">
                    <Calendar className="w-4 h-4 text-[#8B5A18]" aria-hidden="true" />
                    <span>{plan.daysCovered}</span>
                  </div>

                  <div className="my-6 py-5 rounded-xl bg-[#04382B] border border-[#D4A449] shadow-inner">
                    <div className="font-display font-extrabold text-4xl sm:text-5xl text-gold-metallic leading-none">
                      {plan.price}
                    </div>
                    <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFF1D4]/90 mt-2">
                      {plan.period}
                    </p>
                  </div>
                </div>

                <GoldButton
                  href={buildPlanWhatsAppUrl(plan.name, `${plan.price} ${plan.period}`)}
                  target="_blank"
                  variant="primary"
                  className="w-full"
                  ariaLabel={`${plan.ctaLabel} for ${plan.name} at ${plan.price} ${plan.period} on WhatsApp`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{plan.ctaLabel}</span>
                </GoldButton>
              </CreamCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Charges Block */}
        <div className="mt-10 max-w-2xl mx-auto rounded-[16px] bg-[#04382B] border border-[#D4A449]/60 p-6 sm:p-7 shadow-lg">
          <div className="flex items-center justify-center gap-2 text-[#EFCF78] font-display font-bold text-base sm:text-lg tracking-[0.1em] uppercase mb-4">
            <Info className="w-5 h-5" aria-hidden="true" />
            <h3>Additional Charges</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {additionalCharges.map((charge) => (
              <div
                key={charge.label}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#02261D] border border-[#D4A449]/35"
              >
                <span className="font-sans text-sm sm:text-base font-medium text-[#FFF1D4]">
                  {charge.label}:
                </span>
                <span className="font-display font-bold text-lg text-[#EFCF78]">
                  {charge.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
