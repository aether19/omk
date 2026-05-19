import GallerySection from '../sections/GallerySection'

export default function GalleryPage() {
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">GALLERY</p>
          <h1 className="section-heading-dark mt-2">Our Work</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '14px', maxWidth: '480px', lineHeight: 1.75 }}>
            Browse our full portfolio — fish, big game, European mounts, and custom habitat displays.
          </p>
        </div>
      </div>
      <GallerySection />
    </>
  )
}