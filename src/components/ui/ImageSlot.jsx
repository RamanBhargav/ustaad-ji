import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { availableImageSlots } from '../../data/imageManifest';

/**
 * ImageSlot renders responsive AVIF/WebP images when available in public/images/food/.
 * If a slot image is missing or fails to load, it renders a tasteful ornamental card
 * with the dish name (never a broken image icon, stock photo, or cartoon).
 */
export function ImageSlot({
  slot,
  alt,
  dishName,
  width = 800,
  height = 600,
  sizes = '(max-width: 768px) 100vw, 50vw',
  eager = false,
  className = '',
  imgClassName = 'w-full h-full object-cover object-center',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const hasImage = Boolean(slot && availableImageSlots[slot]) && !failed;

  if (!hasImage) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#084736] via-[#04382B] to-[#02261D] border border-[#D4A449]/50 text-center p-4 ${className}`}
        role="img"
        aria-label={alt || dishName || 'Ustaad Ji Homemade Punjabi Dish'}
      >
        <div
          className="absolute inset-2 rounded-[10px] border border-[#EFCF78]/25 pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-11 h-11 rounded-full bg-[#02261D] border border-[#D4A449]/70 flex items-center justify-center text-[#EFCF78] mb-2">
          <UtensilsCrossed className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <p className="font-serif text-sm sm:text-base font-semibold text-[#FFF1D4] leading-snug">
          {dishName || alt}
        </p>
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#EFCF78]/80 mt-1">
          Ustaad Ji Kitchen
        </p>
      </div>
    );
  }

  const webpSrcSet = [
    `/images/food/${slot}-480.webp 480w`,
    `/images/food/${slot}-768.webp 768w`,
    `/images/food/${slot}-1280.webp 1280w`,
  ].join(', ');

  const avifSrcSet = [
    `/images/food/${slot}-480.avif 480w`,
    `/images/food/${slot}-768.avif 768w`,
    `/images/food/${slot}-1280.avif 1280w`,
  ].join(', ');

  return (
    <div className={`relative overflow-hidden bg-[#02261D] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#084736] to-[#02261D] animate-pulse"
        />
      )}
      <picture className="block w-full h-full">
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={`/images/food/${slot}-768.webp`}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding={eager ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${imgClassName} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </picture>
    </div>
  );
}
