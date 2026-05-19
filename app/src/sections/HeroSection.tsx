import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(32px)'
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 1000ms ease, transform 1000ms ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight: '100dvh' }}>

      {/* Background */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
      }} />

      {/* Overlay — rich and dark */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(110deg, rgba(10,9,7,0.90) 0%, rgba(10,9,7,0.74) 42%, rgba(10,9,7,0.28) 72%, rgba(10,9,7,0.08) 100%)',
      }} />

      {/* Gold top accent */}
      <div className="absolute top-0 left-0 right-0" style={{
        height: '2px',
        background: 'linear-gradient(to right, var(--color-gold) 0%, transparent 60%)',
        zIndex: 2,
      }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 md:px-12 lg:px-24"
        style={{ marginLeft: 'clamp(0rem, 4vw, 6vw)', maxWidth: '700px', paddingTop: '68px' }}
      >
        <h1 style={{
          fontFamily: 'var(--font-hero)',
          fontSize: 'clamp(3.2rem, 6.5vw, 6.2rem)',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.0,
          letterSpacing: '-0.01em',
        }}>
          Born in the Field.<br />
          <span style={{ color: 'var(--color-gold)' }}>Built to Last.</span>
        </h1>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1.05rem',
          color: 'rgba(237,232,220,0.72)',
          maxWidth: '440px',
          lineHeight: 1.78,
          marginTop: '28px',
        }}>
          Doug and Laura Watts craft every mount personally — no outsourcing, no shortcuts. Award-winning taxidermy out of Washam, Wyoming.
        </p>

        <div className="flex flex-wrap gap-4" style={{ marginTop: '40px' }}>
          <button
            onClick={() => navigate('/work')}
            className="btn-gold"
            style={{ fontSize: '0.85rem', letterSpacing: '0.07em' }}
          >
            View Our Work
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="btn-outline-dark"
            style={{ fontSize: '0.85rem', letterSpacing: '0.07em' }}
          >
            Get a Free Quote
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ zIndex: 2 }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.56rem',
          letterSpacing: '0.18em',
          color: 'rgba(237,232,220,0.28)',
          textTransform: 'uppercase',
        }}>scroll</span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, rgba(212,146,28,0.6), transparent)',
        }} />
      </div>
    </section>
  )
}