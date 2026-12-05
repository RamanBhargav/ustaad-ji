import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { GoldButton } from './ui/GoldButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Accessible mobile drawer: Esc closes, Tab focus trap, body scroll lock
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawer = drawerRef.current;
    const focusable = drawer
      ? Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'))
      : [];
    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#02261D]/95 backdrop-blur-sm border-b border-[#D4A449]/40 shadow-[0_6px_24px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4"
      >
        {/* Typographic Wordmark Logo (no star/sparkle) */}
        <a
          href="#home"
          className="flex flex-col leading-none focus-gold rounded-md py-1 shrink-0"
        >
          <span className="font-display font-bold text-lg sm:text-xl tracking-[0.08em] text-gold-metallic">
            {siteConfig.shortName}
          </span>
          <span className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#FFF1D4]/90 mt-0.5">
            {siteConfig.subBrand}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-sm font-medium text-[#FFF1D4]/90 hover:text-[#EFCF78] transition-colors py-2 focus-gold rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <GoldButton
              href={buildWhatsAppUrl()}
              target="_blank"
              variant="primary"
              size="sm"
              ariaLabel="Order or Enquire Now on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order / Enquire Now</span>
            </GoldButton>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D4A449]/60 bg-[#02261D]/80 text-[#EFCF78] hover:bg-[#084736] active:scale-95 transition-all focus-gold"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile Navigation Drawer (sibling of header so backdrop-blur never clips fixed positioning) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-[#02261D] border-t border-[#D4A449]/35 px-6 py-8 flex flex-col justify-between overflow-y-auto z-50"
          >
            <ul className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: 0.04 + idx * 0.04, ease: 'easeOut' }}
                >
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex items-center min-h-[48px] px-3 rounded-xl font-serif text-xl text-[#FFF1D4] hover:text-[#EFCF78] hover:bg-[#04382B] transition-colors focus-gold"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.2, ease: 'easeOut' }}
              className="pt-6 border-t border-[#D4A449]/25 flex flex-col gap-3"
            >
              <GoldButton
                href={buildWhatsAppUrl()}
                target="_blank"
                variant="primary"
                className="w-full"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Order / Enquire Now</span>
              </GoldButton>
              <p className="text-center font-sans text-sm text-[#FFF1D4]/75">
                Call / WhatsApp: {siteConfig.phoneDisplay}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
