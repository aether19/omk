import { useScrollReveal } from '../hooks/useScrollReveal'
import AboutSection from '../sections/AboutSection'
import TrustStripSection from '../sections/TrustStripSection'
import ReviewsSection from '../sections/ReviewsSection'
import { Link } from 'react-router'

export default function AboutPage() {
  useScrollReveal(0.12)
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">ABOUT US</p>
          <h1 className="section-heading-dark mt-2">We're Hunters First.</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '12px', maxWidth: '480px', lineHeight: 1.65 }}>
            Doug and Laura Watts — family-run taxidermy out of Washam, Wyoming, built on craft and real attention to detail.
          </p>
        </div>
      </div>
      <AboutSection />
      <TrustStripSection />
      <ReviewsSection />
      <section style={{ backgroundColor: 'var(--color-bg)', padding: '64px 24px', textAlign: 'center' }}>
        <Link to="/contact" className="btn-gold">Start Your Mount</Link>
      </section>
    </>
  )
}