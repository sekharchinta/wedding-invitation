import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { loadGalleryPhotos, type StoredGalleryPhoto } from '../lib/galleryStore';
import { SectionHeading } from '../components/SectionHeading';

const DECORATIVE_CARDS = [
  {
    title: 'Sacred Warmth',
    caption: 'Ivory silk, handwoven zari, and soft marigold petals',
    motif: 'lotus',
  },
  {
    title: 'Quiet Elegance',
    caption: 'Champagne candlelight and timeless family blessings',
    motif: 'arch',
  },
  {
    title: 'Auspicious Union',
    caption: 'Two families gathered in love and gratitude',
    motif: 'botanical',
  },
] as const;

function DecorativeMotif({ type }: { type: (typeof DECORATIVE_CARDS)[number]['motif'] }) {
  if (type === 'lotus') {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className="h-28 w-28 text-wine/80">
        <path
          d="M60 22C51 37 50 54 60 72C70 54 69 37 60 22Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M60 72C46 66 37 54 36 39C46 42 54 53 60 72Z"
          stroke="#D3B17B"
          strokeWidth="1.25"
        />
        <path
          d="M60 72C74 66 83 54 84 39C74 42 66 53 60 72Z"
          stroke="#D3B17B"
          strokeWidth="1.25"
        />
        <path
          d="M24 58C34 72 47 79 60 79C73 79 86 72 96 58C85 62 72 68 60 79C48 68 35 62 24 58Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M36 92H84" stroke="#D3B17B" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'arch') {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className="h-28 w-28 text-gold-muted">
        <path
          d="M28 96V54C28 36 42 22 60 22C78 22 92 36 92 54V96"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M36 96V56C36 42 46.5 31 60 31C73.5 31 84 42 84 56V96"
          stroke="#742F35"
          strokeWidth="1.1"
          strokeOpacity="0.65"
        />
        <circle cx="60" cy="58" r="10" stroke="currentColor" strokeWidth="1.1" />
        <path d="M22 96H98" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className="h-28 w-28 text-sage">
      <path d="M60 94V28" stroke="#D3B17B" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M60 44C49 41 43 34 42 25C51 27 57 34 60 44Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M60 44C71 41 77 34 78 25C69 27 63 34 60 44Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M60 66C47 62 39 54 38 43C49 46 56 54 60 66Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M60 66C73 62 81 54 82 43C71 46 64 54 60 66Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M60 84C50 81 44 74 43 66C51 68 57 74 60 84Z" stroke="#742F35" strokeWidth="1.15" strokeOpacity="0.65" />
      <path d="M60 84C70 81 76 74 77 66C69 68 63 74 60 84Z" stroke="#742F35" strokeWidth="1.15" strokeOpacity="0.65" />
    </svg>
  );
}

interface SlotStyle {
  translateX: number;
  scale: number;
  zIndex: number;
  opacity: number;
}

function getSlotStyle(offset: number, isCompact: boolean): SlotStyle {
  const abs = Math.abs(offset);
  const sign = offset < 0 ? -1 : 1;

  if (abs === 0) {
    return { translateX: 0, scale: 1, zIndex: 40, opacity: 1 };
  }
  if (abs === 1) {
    return {
      translateX: sign * (isCompact ? 54 : 152),
      scale: 0.86,
      zIndex: 30,
      opacity: 1,
    };
  }
  if (abs === 2) {
    return {
      translateX: sign * (isCompact ? 94 : 264),
      scale: 0.73,
      zIndex: 20,
      opacity: 1,
    };
  }
  return {
    translateX: sign * (isCompact ? 124 : 348),
    scale: 0.61,
    zIndex: 10,
    opacity: 1,
  };
}

export function GallerySection() {
  const { gallery } = weddingConfig;
  const [photos, setPhotos] = useState<StoredGalleryPhoto[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    loadGalleryPhotos().then((loaded) => {
      if (active) {
        setPhotos(loaded);
        setActiveIndex(0);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const updateWidth = () => setIsCompact(window.innerWidth < 768);
    updateWidth();
    window.addEventListener('resize', updateWidth, { passive: true });
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const hasPhotos = photos.length > 0;

  const goPrev = useCallback(() => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goNext = useCallback(() => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null || !hasPhotos) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, hasPhotos, photos.length]);

  const visibleSlots = useMemo(() => {
    if (!hasPhotos) return [];
    const maxRadius = isCompact ? 2 : 3;
    const radius = Math.min(maxRadius, Math.floor((photos.length - 1) / 2));

    const offsets: number[] = [];
    for (let o = -radius; o <= radius; o += 1) {
      offsets.push(o);
    }
    // For exactly 2 photos, include +1 so both are visible side-by-side
    if (photos.length === 2) {
      offsets.push(1);
    }

    const seen = new Set<string>();
    const slots: Array<{ offset: number; index: number; photo: StoredGalleryPhoto }> = [];

    for (const offset of offsets) {
      const idx = (activeIndex + offset + photos.length) % photos.length;
      const photo = photos[idx];
      if (!seen.has(photo.id)) {
        seen.add(photo.id);
        slots.push({ offset, index: idx, photo });
      }
    }

    return slots;
  }, [hasPhotos, isCompact, photos, activeIndex]);

  const activePhoto = hasPhotos ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-label="Gallery and Aesthetic Keepsake"
      className="scroll-mt-16 border-y border-gold/20 bg-beige/45 py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={hasPhotos ? 'Our Moments' : gallery.eyebrow}
          heading={hasPhotos ? 'Celebration Gallery' : gallery.heading}
          subtitle={
            hasPhotos
              ? 'Cherished memories and sacred moments captured with family and loved ones.'
              : gallery.decorativeSubheading
          }
        />

        {hasPhotos ? (
          <div className="mt-10">
            {/* Stepped Polaroid Coverflow Carousel */}
            <div
              className="relative mx-auto flex h-[320px] w-full max-w-5xl items-center justify-center overflow-hidden select-none sm:h-[420px] lg:h-[460px]"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                const delta = endX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 40) {
                  if (delta < 0) goNext();
                  else goPrev();
                }
              }}
              aria-roledescription="carousel"
              aria-label="Wedding photo gallery"
            >
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-1 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory/85 text-wine shadow-sm backdrop-blur-xs transition-all hover:bg-ivory hover:scale-105 sm:left-3"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}

              <div className="relative flex h-full w-full items-center justify-center">
                <AnimatePresence initial={false}>
                  {visibleSlots.map(({ offset, index, photo }) => {
                    const slot = getSlotStyle(offset, isCompact);
                    const isCenter = offset === 0;

                    return (
                      <motion.button
                        key={photo.id}
                        type="button"
                        onClick={() => {
                          if (isCenter) setLightboxIndex(index);
                          else setActiveIndex(index);
                        }}
                        aria-label={
                          isCenter
                            ? `Open ${photo.caption || `photo ${index + 1}`} in full view`
                            : `View ${photo.caption || `photo ${index + 1}`}`
                        }
                        initial={{
                          x: slot.translateX * 1.15,
                          scale: slot.scale * 0.9,
                          opacity: 0,
                        }}
                        animate={{
                          x: slot.translateX,
                          scale: slot.scale,
                          opacity: slot.opacity,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.68,
                          transition: { duration: 0.25 },
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 28,
                          mass: 0.9,
                        }}
                        style={{ zIndex: slot.zIndex }}
                        className={`absolute w-[225px] origin-center rounded-[3px] border border-gold/30 bg-white p-2.5 pb-8 text-center sm:w-[340px] sm:p-3.5 sm:pb-11 lg:w-[400px] ${
                          isCenter
                            ? 'cursor-zoom-in shadow-[0_22px_50px_-14px_rgba(40,39,36,0.35)]'
                            : 'cursor-pointer shadow-[0_14px_30px_-14px_rgba(40,39,36,0.25)] hover:brightness-105'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-beige/40">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading={Math.abs(offset) <= 1 ? 'eager' : 'lazy'}
                            decoding="async"
                            draggable={false}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out"
                          />
                        </div>

                        <div className="mt-2.5 flex min-h-[1.35rem] items-center justify-center px-2 sm:mt-3">
                          <span
                            className={`truncate font-serif text-base italic text-wine transition-opacity duration-300 sm:text-lg ${
                              isCenter ? 'opacity-100' : 'opacity-0'
                            }`}
                          >
                            {photo.caption || `Moment ${index + 1}`}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-1 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory/85 text-wine shadow-sm backdrop-blur-xs transition-all hover:bg-ivory hover:scale-105 sm:right-3"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}
            </div>

            {/* Subtle editorial floor rule + counter */}
            <div className="mx-auto mt-2 max-w-xl border-t border-gold/35 pt-4 text-center">
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                {activePhoto?.caption ? `${activePhoto.caption} • ` : ''}
                {activeIndex + 1} of {photos.length}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DECORATIVE_CARDS.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center rounded-2xl border border-gold/30 bg-ivory/95 px-6 py-10 text-center"
              >
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-gold/25 bg-beige/30">
                  <DecorativeMotif type={card.motif} />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium text-wine">
                  {card.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted">
                  {card.caption}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Full-View Lightbox */}
      {hasPhotos && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/70 text-ivory transition-colors hover:bg-charcoal"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous image"
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/70 text-ivory hover:bg-charcoal sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                aria-label="Next image"
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/70 text-ivory hover:bg-charcoal sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <AnimatePresence mode="wait">
            <motion.figure
              key={photos[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[86vh] max-w-4xl text-center"
            >
              <img
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].alt}
                className="max-h-[75vh] w-auto rounded-lg border-4 border-white/95 object-contain shadow-2xl"
              />
              <figcaption className="mt-3 font-serif text-lg italic text-ivory/90">
                {photos[lightboxIndex].caption || `Moment ${lightboxIndex + 1}`}
                <span className="ml-3 font-sans text-xs not-italic tracking-widest text-ivory/65">
                  ({lightboxIndex + 1} / {photos.length})
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
