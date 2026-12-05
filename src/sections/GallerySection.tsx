import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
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

export function GallerySection() {
  const { gallery } = weddingConfig;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasPhotos = gallery.enabled && gallery.images.length > 0;

  useEffect(() => {
    if (lightboxIndex === null || !hasPhotos) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.images.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + gallery.images.length) % gallery.images.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, hasPhotos, gallery.images.length]);

  return (
    <section
      id="gallery"
      aria-label="Gallery and Aesthetic Keepsake"
      className="scroll-mt-16 border-y border-gold/20 bg-beige/45 py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={gallery.eyebrow}
          heading={hasPhotos ? 'Celebration Moments' : gallery.heading}
          subtitle={gallery.decorativeSubheading}
        />

        {hasPhotos ? (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.images.map((image, idx) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/30 bg-ivory text-left"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {image.caption && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/70 to-transparent px-4 py-3 text-xs text-ivory">
                    {image.caption}
                  </span>
                )}
              </button>
            ))}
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

      {/* Accessible Lightbox for when real venue/detail images are supplied */}
      {hasPhotos && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory transition-colors hover:bg-charcoal"
          >
            <X className="h-5 w-5" />
          </button>

          {gallery.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + gallery.images.length) % gallery.images.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory hover:bg-charcoal"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % gallery.images.length)
                }
                aria-label="Next image"
                className="absolute right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory hover:bg-charcoal"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure className="max-h-[85vh] max-w-4xl text-center">
            <img
              src={gallery.images[lightboxIndex].src}
              alt={gallery.images[lightboxIndex].alt}
              className="max-h-[75vh] w-auto rounded-xl object-contain"
            />
            {gallery.images[lightboxIndex].caption && (
              <figcaption className="mt-3 text-sm text-ivory/85">
                {gallery.images[lightboxIndex].caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
}
