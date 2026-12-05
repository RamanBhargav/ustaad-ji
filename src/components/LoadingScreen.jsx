import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Package, ShoppingBag } from 'lucide-react';
import { CornerFiligree } from './ui/Ornament';

const PARTICLES = [
  { top: '26%', left: '22%', size: 4, duration: '5.2s', delay: '0s' },
  { top: '32%', left: '76%', size: 3, duration: '6.1s', delay: '0.6s' },
  { top: '44%', left: '16%', size: 3, duration: '4.8s', delay: '1.1s' },
  { top: '48%', left: '84%', size: 5, duration: '5.6s', delay: '0.3s' },
  { top: '62%', left: '24%', size: 4, duration: '6.4s', delay: '0.9s' },
  { top: '58%', left: '74%', size: 3, duration: '5.0s', delay: '1.5s' },
  { top: '22%', left: '54%', size: 3, duration: '5.8s', delay: '0.4s' },
  { top: '36%', left: '34%', size: 2.5, duration: '4.6s', delay: '1.2s' },
  { top: '38%', left: '66%', size: 2.5, duration: '5.4s', delay: '0.7s' },
  { top: '66%', left: '48%', size: 3.5, duration: '6.0s', delay: '0.2s' },
];

const SERVICES = [
  { label: 'Dine In', icon: Utensils },
  { label: 'Tiffin Service', icon: Package },
  { label: 'Takeaway', icon: ShoppingBag },
];

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(12);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let maxSeen = 12;
    const timers = [];

    const advanceTo = (target) => {
      if (cancelled) return;
      maxSeen = Math.max(maxSeen, target);
      setProgress(maxSeen);
    };

    const preloadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    const domPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    const fontsPromise = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    const assetsPromise = Promise.all([
      preloadImage('/images/ustaad-ji-logo.webp'),
      preloadImage('/images/food/hero-thali-768.webp'),
    ]);

    const minDisplayBeat = new Promise((resolve) => {
      timers.push(setTimeout(resolve, 950));
    });
    const safetyTimeout = new Promise((resolve) => {
      timers.push(setTimeout(resolve, 2600));
    });

    domPromise.then(() => advanceTo(38));
    fontsPromise.then(() => advanceTo(62));
    assetsPromise.then(() => advanceTo(86));

    const finishLoading = () => {
      if (cancelled) return;
      advanceTo(100);
      timers.push(
        setTimeout(() => {
          if (!cancelled) setIsExiting(true);
        }, 220)
      );
      timers.push(
        setTimeout(() => {
          if (!cancelled) onComplete?.();
        }, 650)
      );
    };

    Promise.race([
      Promise.all([domPromise, fontsPromise, assetsPromise, minDisplayBeat]),
      safetyTimeout,
    ]).then(finishLoading);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="ustaad-ji-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Ustaad Ji Restaurant and Tiffin Service"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#002C20] text-[#FFF1D4] overflow-hidden px-5 py-8 sm:py-12 select-none"
        >
          {/* Slow-moving Mughal Floral / Paisley Pattern Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06] loader-pattern-drift"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 6 C49 18, 60 30, 60 44 C60 57, 49 66, 36 66 C23 66, 12 57, 12 44 C12 30, 23 18, 36 6 Z' fill='none' stroke='%23EFCF78' stroke-width='1'/%3E%3Cpath d='M36 18 C43 25, 48 33, 48 42 C48 50, 43 56, 36 56 C29 56, 24 50, 24 42 C24 33, 29 25, 36 18 Z' fill='none' stroke='%23D4A449' stroke-width='0.8'/%3E%3Ccircle cx='36' cy='41' r='3' fill='%23EFCF78' fill-opacity='0.45'/%3E%3C/svg%3E")`,
              backgroundSize: '72px 72px',
            }}
          />

          {/* Soft Radial Golden Illumination behind Logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(212, 164, 73, 0.18) 0%, rgba(4, 56, 43, 0.35) 36%, rgba(0, 44, 32, 0.94) 75%)',
            }}
          />

          {/* Self-drawing Thin Golden Ornamental Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[18px]"
          >
            <svg className="w-full h-full" preserveAspectRatio="none">
              <motion.rect
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="16"
                ry="16"
                fill="none"
                stroke="#D4A449"
                strokeWidth="1.25"
                strokeOpacity="0.7"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.0, ease: 'easeInOut' }}
              />
            </svg>
            <div className="absolute inset-1.5 rounded-[14px] border border-[#EFCF78]/20 pointer-events-none" />
          </div>

          {/* Four Delicate Gold Mandala Corner Ornaments */}
          <CornerFiligree position="top-left" className="!text-[#EFCF78]/28 !w-28 !h-28 sm:!w-40 sm:!h-40 m-3 sm:m-5" />
          <CornerFiligree position="top-right" className="!text-[#EFCF78]/28 !w-28 !h-28 sm:!w-40 sm:!h-40 m-3 sm:m-5" />
          <CornerFiligree position="bottom-left" className="!text-[#EFCF78]/28 !w-28 !h-28 sm:!w-40 sm:!h-40 m-3 sm:m-5" />
          <CornerFiligree position="bottom-right" className="!text-[#EFCF78]/28 !w-28 !h-28 sm:!w-40 sm:!h-40 m-3 sm:m-5" />

          {/* Subtle Floating Golden Particles (circular motes, no stars/sparkles) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="loader-particle absolute rounded-full bg-[#EFCF78] blur-[0.5px]"
                style={{
                  top: p.top,
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--particle-duration': p.duration,
                  '--particle-delay': p.delay,
                }}
              />
            ))}
          </div>

          {/* Top Spacer */}
          <div className="h-4 sm:h-6 shrink-0" aria-hidden="true" />

          {/* Center Hero: Authentic Transparent Ustaad Ji Logo + Tagline + Progress */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full mx-auto my-auto">
            {/* Logo Reveal with Breathing Glow & Masked Metallic Light Sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
              className="relative w-[240px] sm:w-[310px] md:w-[360px] aspect-[2/1] mb-6 sm:mb-8"
            >
              <picture className="block w-full h-full">
                <source type="image/webp" srcSet="/images/ustaad-ji-logo.webp" />
                <img
                  src="/images/ustaad-ji-logo.png"
                  alt="Ustaad Ji – Restaurant & Tiffin Service"
                  width={1024}
                  height={512}
                  className="w-full h-full object-contain loader-logo-glow"
                />
              </picture>

              {/* Masked Metallic Sheen Sweep confined strictly to Logo Pixels */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: "url('/images/ustaad-ji-logo.webp')",
                  maskImage: "url('/images/ustaad-ji-logo.webp')",
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              >
                <div
                  className="loader-logo-sheen absolute inset-y-0 w-1/3"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255, 245, 210, 0.55) 50%, transparent 100%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="font-serif font-bold text-xl sm:text-2xl md:text-[26px] tracking-wide text-gold-metallic leading-snug mb-2"
            >
              A Royal Taste, Crafted with Passion
            </motion.p>

            {/* Status Subtitle with Animated Ellipsis */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="font-sans text-xs sm:text-sm tracking-[0.16em] uppercase text-[#FFF1D4]/80 mb-6"
            >
              Preparing a Delicious Experience
              <span className="inline-flex w-5 justify-start ml-0.5" aria-hidden="true">
                <motion.span
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                >
                  .
                </motion.span>
                <motion.span
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                >
                  .
                </motion.span>
                <motion.span
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                >
                  .
                </motion.span>
              </span>
            </motion.p>

            {/* Gold Progress Bar + Percentage */}
            <div className="w-full max-w-xs sm:max-w-sm">
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="relative h-2 w-full rounded-full bg-[#04382B] border border-[#D4A449]/45 overflow-hidden shadow-inner"
              >
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-[#B58348] via-[#EFCF78] to-[#FFF0BA] transition-[width] duration-300 ease-out overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  <span
                    aria-hidden="true"
                    className="loader-bar-shine absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  />
                </div>
              </div>

              <p className="mt-2.5 font-display text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#EFCF78]">
                {progress}%
              </p>
            </div>
          </div>

          {/* Bottom Restaurant Identity: Dine In • Tiffin Service • Takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="relative z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4"
          >
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <React.Fragment key={service.label}>
                  <div className="group flex items-center gap-2 text-[#FFF1D4]/85 hover:text-[#EFCF78] transition-colors">
                    <Icon
                      className="w-4 h-4 text-[#D4A449] group-hover:text-[#EFCF78] transition-colors"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="font-sans text-xs sm:text-sm font-medium tracking-[0.12em] uppercase">
                      {service.label}
                    </span>
                  </div>
                  {idx < SERVICES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-3.5 w-[1px] bg-[#D4A449]/45"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
