import React from 'react';
import { Clock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function DeliveryInfo() {
  return (
    <section
      id="delivery"
      aria-label="Delivery information"
      className="py-12 md:py-16 bg-[#02261D] border-b border-[#D4A449]/25"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto rounded-[18px] bg-[#04382B] border-2 border-[#D4A449] px-6 py-7 sm:px-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]">
          <div
            className="w-14 h-14 rounded-full bg-[#02261D] border-2 border-[#EFCF78] flex items-center justify-center text-[#EFCF78] shrink-0"
            aria-hidden="true"
          >
            <Clock className="w-7 h-7" strokeWidth={1.8} />
          </div>
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EFCF78]">
              Evening Tiffin Delivery
            </p>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#FFF1D4] mt-1">
              Delivery Time: {siteConfig.deliveryWindow}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
