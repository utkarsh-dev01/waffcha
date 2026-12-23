import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { GALLERY_ITEMS } from '../data/waffchaData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  };

  return (
    <section
      id="gallery"
      className="bg-cream-soft text-charcoal py-section px-gutter-md md:px-gutter-xl border-b-2 border-charcoal"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-editorial italic text-editorial-italic text-cta-teal">
              Inside &amp; on the plate
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase tracking-tight">
              CAFÉ GALLERY
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-muted max-w-md">
            A glimpse of our Belgian waffles, pancakes, sundaes, shakes, and the
            warm golden energy of Waffcha. Tap any photo to inspect up close.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
          {GALLERY_ITEMS.map((item, index) => (
            <figure
              key={item.id}
              className={`${item.colSpanClass} rounded-lg overflow-hidden border-2 border-charcoal bg-surface shadow-[4px_4px_0_#151515]`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${item.alt}`}
                className="block w-full h-full group text-left overflow-hidden focus-visible:outline-offset-[-2px]"
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.caption}
                  className={`${item.imageClass} transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]`}
                />
              </button>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.alt}
          className="fixed inset-0 z-[100] bg-charcoal/85 flex items-center justify-center p-gutter-md md:p-gutter-xl"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-surface border-2 border-charcoal rounded-lg overflow-hidden shadow-[8px_8px_0_#FFC928]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-brand-yellow border-b-2 border-charcoal px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal truncate">
                {selectedItem.caption}
              </span>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <span className="font-label text-label-sm text-charcoal tabular-nums">
                  {selectedIndex !== null ? selectedIndex + 1 : 0} /{' '}
                  {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close gallery preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-charcoal border-2 border-charcoal hover:bg-cream transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative bg-cream">
              <SafeImage
                src={selectedItem.src}
                alt={selectedItem.alt}
                fallbackLabel={selectedItem.caption}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface/95 text-charcoal border-2 border-charcoal shadow-[2px_2px_0_#151515] hover:bg-brand-yellow transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface/95 text-charcoal border-2 border-charcoal shadow-[2px_2px_0_#151515] hover:bg-brand-yellow transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
