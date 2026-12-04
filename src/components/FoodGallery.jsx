import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { galleryItems } from '../data/gallery';
import { SectionHeading } from './ui/SectionHeading';
import { ImageSlot } from './ui/ImageSlot';

export function FoodGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const triggerRefs = useRef([]);
  const closeBtnRef = useRef(null);

  const isOpen = selectedIndex !== null;
  const activeItem = isOpen ? galleryItems[selectedIndex] : null;

  const closeLightbox = useCallback(() => {
    const idx = selectedIndex;
    setSelectedIndex(null);
    requestAnimationFrame(() => {
      triggerRefs.current[idx]?.focus();
    });
  }, [selectedIndex]);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % galleryItems.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeLightbox]);

  return (
    <section id="gallery" className="section-pad bg-[#04382B] border-b border-[#D4A449]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="From Our Kitchen"
          title="Food Gallery"
          subtitle="A closer look at our homemade Punjabi curries, thalis, soft rotis, and steamed rice."
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => (triggerRefs.current[idx] = el)}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title} in gallery lightbox`}
              className="group relative text-left rounded-[16px] overflow-hidden border border-[#D4A449]/60 bg-[#02261D] shadow-lg focus-gold cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ImageSlot
                  slot={item.slot}
                  alt={item.title}
                  dishName={item.title}
                  width={768}
                  height={576}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4 flex items-center justify-between gap-3 border-t border-[#D4A449]/35">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#FFF1D4] group-hover:text-[#EFCF78] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#FFF1D4]/75 line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#04382B] border border-[#D4A449]/60 flex items-center justify-center text-[#EFCF78] shrink-0">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {isOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          className="fixed inset-0 z-50 bg-[#02261D]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-3xl w-full rounded-[20px] bg-[#04382B] border-2 border-[#D4A449] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-gold-metallic">
                {activeItem.title}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="w-11 h-11 rounded-full bg-[#02261D] border border-[#D4A449]/70 text-[#EFCF78] flex items-center justify-center hover:bg-[#084736] focus-gold cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full rounded-[14px] overflow-hidden border border-[#D4A449]/40">
              <ImageSlot
                slot={activeItem.slot}
                alt={activeItem.title}
                dishName={activeItem.title}
                width={1280}
                height={960}
                sizes="(max-width: 768px) 95vw, 720px"
                className="w-full h-full"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-sans text-sm sm:text-base text-[#FFF1D4]/90">
                {activeItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  aria-label="Previous dish"
                  className="w-11 h-11 rounded-full bg-[#02261D] border border-[#D4A449]/60 text-[#EFCF78] flex items-center justify-center hover:bg-[#084736] focus-gold cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % galleryItems.length)}
                  aria-label="Next dish"
                  className="w-11 h-11 rounded-full bg-[#02261D] border border-[#D4A449]/60 text-[#EFCF78] flex items-center justify-center hover:bg-[#084736] focus-gold cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
