import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GoldDivider } from './BotanicalDecor';

const aspectClasses = {
  tall: 'aspect-[3/4]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  wide: 'aspect-[4/3]',
};

export function GallerySection({ photos }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIdx, photos.length]);

  const activePhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <section
      id="gallery"
      className="relative scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.32em] text-[#8f6716]">
            Captured Moments
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold text-[#173828] sm:text-5xl">
            Our Gallery
          </h2>
          <GoldDivider className="mt-4" />
          <p className="font-editorial mx-auto mt-4 max-w-lg text-sm text-[#5e432f] sm:text-base">
            Tap any photograph to view it full-screen in our keepsake gallery.
          </p>
        </motion.div>

        {/* Responsive Masonry-style layout */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 sm:gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-[20px] border border-[#c19332]/35 bg-[#efe4cc] text-left shadow-[0_14px_30px_-18px_rgba(23,56,40,0.3)] focus:outline-none focus:ring-2 focus:ring-[#b58724] focus:ring-offset-2 focus:ring-offset-[#faf5ea] sm:mb-6"
              aria-label={`Open full view: ${photo.caption}`}
            >
              <div className={`relative w-full overflow-hidden ${aspectClasses[photo.aspect] || 'aspect-[4/5]'}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft painterly hover veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10261b]/80 via-[#10261b]/10 to-transparent opacity-80 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#faf4e6]/55 bg-[#143123]/70 text-[#faf4e6] opacity-90 transition-all duration-300 sm:scale-90 sm:opacity-0 sm:group-hover:scale-100 sm:group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-500 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <p className="font-display text-lg font-medium text-[#faf5ea]">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1e16]/94 p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close gallery view"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#dfbe6c]/50 bg-[#173828]/80 text-[#faf4e6] transition-colors hover:bg-[#1e4a34] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((prev) => (prev - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfbe6c]/45 bg-[#173828]/80 text-[#faf4e6] transition-colors hover:bg-[#1e4a34] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((prev) => (prev + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfbe6c]/45 bg-[#173828]/80 text-[#faf4e6] transition-colors hover:bg-[#1e4a34] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.figure
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto rounded-2xl border border-[#dfbe6c]/40 object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center">
                <p className="font-display text-xl text-[#faf4e6] sm:text-2xl">
                  {activePhoto.caption}
                </p>
                <p className="font-ui mt-1 text-[11px] uppercase tracking-[0.24em] text-[#dfbe6c]/80">
                  {selectedIdx + 1} / {photos.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
