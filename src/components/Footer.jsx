import React from 'react';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { OrnamentalDivider } from './ui/Ornament';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#02261D] text-[#FFF1D4]/85 pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#D4A449]/25">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-xl tracking-[0.08em] text-gold-metallic">
              {siteConfig.shortName}
            </p>
            <p className="font-sans text-xs font-semibold tracking-[0.24em] text-[#EFCF78] mt-0.5 mb-4">
              {siteConfig.subBrand}
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#FFF1D4]/80 max-w-sm">
              {siteConfig.tone}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-[0.16em] text-[#EFCF78] mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 font-sans text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#EFCF78] transition-colors focus-gold rounded py-0.5 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-[0.16em] text-[#EFCF78] mb-4">
              Contact &amp; Delivery
            </h2>
            <ul className="space-y-3 font-sans text-sm">
              <li>
                <a
                  href={siteConfig.phoneTel}
                  className="inline-flex items-center gap-2.5 hover:text-[#EFCF78] transition-colors focus-gold rounded"
                >
                  <Phone className="w-4 h-4 text-[#EFCF78]" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#EFCF78] transition-colors focus-gold rounded"
                >
                  <MessageCircle className="w-4 h-4 text-[#EFCF78]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#FFF1D4]/80">
                <Clock className="w-4 h-4 text-[#EFCF78]" aria-hidden="true" />
                <span>Delivery: {siteConfig.deliveryWindow}</span>
              </li>
            </ul>
          </div>
        </div>

        <OrnamentalDivider className="w-48 mx-auto my-6" />

        <p className="text-center font-sans text-xs sm:text-sm text-[#FFF1D4]/70">
          &copy; {CURRENT_YEAR} {siteConfig.businessName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
