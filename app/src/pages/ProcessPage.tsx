import { useScrollReveal } from '../hooks/useScrollReveal'
import ProcessSection from '../sections/ProcessSection'
import FieldDressingSection from '../sections/FieldDressingSection'
import { Link } from 'react-router'

export default function ProcessPage() {
  useScrollReveal(0.12)
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">HOW IT WORKS</p>
          <h1 className="section-heading-dark mt-2">From Field to Wall</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '12px', maxWidth: '480px', lineHeight: 1.65 }}>
            Three simple steps — drop it off, trust the craft, take home something that lasts a lifetime.
          </p>
        </div>
      </div>
      <ProcessSection />
      <FieldDressingSection />
      <section style={{ backgroundColor: 'var(--color-bg)', padding: '64px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '1rem' }}>
          Questions about your specific animal? Give us a call or send a message.
        </p>
        <Link to="/contact" className="btn-gold">Get in Touch</Link>
      </section>
    </>
  )
}