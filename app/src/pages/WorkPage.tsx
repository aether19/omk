import { useScrollReveal } from '../hooks/useScrollReveal'
import GallerySection from '../sections/GallerySection'

export default function WorkPage() {
  useScrollReveal(0.12)
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">OUR WORK</p>
          <h1 className="section-heading-dark mt-2">Crafted to Last a Lifetime</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '12px', maxWidth: '480px', lineHeight: 1.65 }}>
            Browse our full gallery — fish, big game, European mounts, and custom habitat displays.
          </p>
        </div>
      </div>
      <GallerySection />
    </>
  )
}