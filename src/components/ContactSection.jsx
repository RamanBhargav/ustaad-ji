import React from 'react';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { SectionHeading } from './ui/SectionHeading';
import { CreamCard } from './ui/CreamCard';
import { GoldButton } from './ui/GoldButton';
import { IconBadge } from './ui/IconBadge';

export function ContactSection() {
  return (
    <section id="contact" className="section-pad bg-[#04382B] border-b border-[#D4A449]/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Order or Enquire Today"
          subtitle="Have questions about our weekly menu or ready to start your monthly tiffin subscription? Reach out directly by phone or WhatsApp."
          className="mb-12"
        />

        <CreamCard className="max-w-3xl mx-auto p-7 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <IconBadge icon={Phone} size="md" />
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5A18]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={siteConfig.phoneTel}
                    className="font-display font-bold text-2xl text-[#2B150C] hover:text-[#04382B] transition-colors focus-gold rounded"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <p className="font-sans text-[15px] leading-relaxed text-[#3A1E11]/90">
                Message us on WhatsApp to receive full subscription details or call directly to
                book your 5-day, 6-day, or 7-day monthly tiffin plan.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <GoldButton
                href={buildWhatsAppUrl()}
                target="_blank"
                variant="primary"
                className="w-full"
                ariaLabel="Message Ustaad Ji Non-Veg Tiffin on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </GoldButton>

              <GoldButton
                href={siteConfig.phoneTel}
                variant="dark"
                className="w-full"
                ariaLabel={`Call ${siteConfig.phoneDisplay}`}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </GoldButton>

              <GoldButton
                href={buildWhatsAppUrl(
                  'Hello Ustaad Ji Non-Veg Tiffin, I would like to start a monthly subscription. Please share the next steps.'
                )}
                target="_blank"
                variant="dark"
                className="w-full"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                <span>Subscription Enquiry</span>
              </GoldButton>
            </div>
          </div>
        </CreamCard>
      </div>
    </section>
  );
}
