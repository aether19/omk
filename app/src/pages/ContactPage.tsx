import { useScrollReveal } from '../hooks/useScrollReveal'
import ContactSection from '../sections/ContactSection'

export default function ContactPage() {
  useScrollReveal(0.12)
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">CONTACT</p>
          <h1 className="section-heading-dark mt-2">Get in Touch</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '12px', maxWidth: '480px', lineHeight: 1.65 }}>
            Open 7 days by appointment. Tell us about your animal and we'll get back to you within 24 hours.
          </p>
        </div>
      </div>
      <ContactSection />
    </>
  )
}