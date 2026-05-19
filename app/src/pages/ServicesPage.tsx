import { useScrollReveal } from '../hooks/useScrollReveal'
import ServicesSection from '../sections/ServicesSection'
import TrustStripSection from '../sections/TrustStripSection'
import { Link } from 'react-router'

export default function ServicesPage() {
  useScrollReveal(0.12)
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">SERVICES & PRICING</p>
          <h1 className="section-heading-dark mt-2">What We Offer</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '12px', maxWidth: '480px', lineHeight: 1.65 }}>
            From shoulder mounts to full life-size habitat displays — every service handled start to finish by Doug and Laura.
          </p>
        </div>
      </div>
      <ServicesSection />
      <TrustStripSection />
      <section style={{ backgroundColor: 'var(--color-bg)', padding: '64px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '1rem' }}>
          Ready to get started? Contact us for an exact quote on your mount.
        </p>
        <Link to="/contact" className="btn-gold">Get a Free Quote</Link>
      </section>
    </>
  )
}