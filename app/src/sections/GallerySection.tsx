import { useState, useCallback, useEffect } from 'react';
import { featuredImages, masonryImages, galleryCategories, type GalleryCategory, type GalleryImage } from '../data/gallery';

interface LightboxState {
  image: GalleryImage;
  index: number;
}

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filteredImages = activeFilter === 'all'
    ? masonryImages
    : masonryImages.filter((img) => img.category === activeFilter);

  const openLightbox = useCallback((image: GalleryImage) => {
    setLightbox({ image, index: 0 });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, closeLightbox]);

  return (
    <section id="work" data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-[1200px] mx-auto px-6 pt-20 md:pt-24 pb-8">
        {/* Header */}
        <div data-reveal>
          <p className="section-eyebrow">OUR WORK</p>
          <h2 className="section-heading mt-2">Crafted to Last a Lifetime</h2>
        </div>

        {/* Featured row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          {featuredImages.map((img, i) => (
            <div
              key={`featured-${i}`}
              data-reveal
              className="gallery-card relative"
              style={{ aspectRatio: '3/4' }}
              onClick={() => openLightbox(img)}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.alt}`}
              onKeyDown={(e) => { if (e.key === 'Enter') openLightbox(img); }}
            >
              {img.award && <span className="award-badge">{img.award}</span>}
              <img
                src={img.src}
                alt={img.alt}
                loading="eager"
                style={{ aspectRatio: '3/4' }}
              />
              <div className="hover-overlay">
                <span className="species-name">{img.speciesName}</span>
                <span className="mount-type">{img.mountType}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider" aria-hidden="true">
        <span className="line" />
        <span className="diamond" />
        <span className="line" />
      </div>

      {/* Filter tabs */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div
          className="flex flex-wrap gap-6 md:gap-8 justify-center"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat.key}
              role="tab"
              aria-pressed={activeFilter === cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className="cursor-pointer bg-transparent border-none transition-all duration-200 pb-1"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                color: activeFilter === cat.key ? 'var(--color-text)' : 'var(--color-text-muted)',
                borderBottom: activeFilter === cat.key ? '3px solid var(--color-gold)' : '3px solid transparent',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div
          className="columns-1 md:columns-2 lg:columns-3 gap-4 mt-10 pb-8"
          style={{ columnFill: 'balance' }}
        >
          {filteredImages.map((img, i) => (
            <div
              key={`${img.src}-${i}`}
              className="gallery-card relative mb-4 break-inside-avoid"
              style={{ aspectRatio: img.aspectRatio }}
              onClick={() => openLightbox(img)}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.alt}`}
              onKeyDown={(e) => { if (e.key === 'Enter') openLightbox(img); }}
            >
              {img.award && <span className="award-badge">{img.award}</span>}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                style={{ aspectRatio: img.aspectRatio }}
              />
              <div className="hover-overlay">
                <span className="species-name">{img.speciesName}</span>
                <span className="mount-type">{img.mountType}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider" aria-hidden="true">
        <span className="line" />
        <span className="diamond" />
        <span className="line" />
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(26, 18, 8, 0.92)' }}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            className="absolute top-4 right-4 text-[var(--color-nav-text)] p-2 z-10"
            onClick={closeLightbox}
            aria-label="Close"
            autoFocus
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div
            className="max-w-[90vw] max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.image.src}
              alt={lightbox.image.alt}
              className="max-w-full max-h-[75vh] object-contain"
              style={{ border: '1px solid var(--color-border)' }}
            />
            <p
              className="mt-4 text-center"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-nav-text)',
                fontSize: '0.9rem',
              }}
            >
              {lightbox.image.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
