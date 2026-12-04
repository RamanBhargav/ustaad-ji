import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed z-40 right-4 bottom-4 sm:right-6 sm:bottom-6 flex flex-col items-end gap-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-[#02261D] border border-[#D4A449] text-[#EFCF78] shadow-lg flex items-center justify-center hover:bg-[#084736] hover:-translate-y-0.5 transition-all focus-gold cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="inline-flex items-center gap-2 min-h-[48px] px-4 sm:px-5 rounded-full bg-gradient-to-b from-[#F5DA8D] via-[#EFCF78] to-[#D4A449] text-[#04382B] font-sans font-bold text-sm shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-[#FFF1D4]/40 hover:-translate-y-0.5 transition-all focus-gold"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
