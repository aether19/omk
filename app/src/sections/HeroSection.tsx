import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  // Simple entrance — fade + slide up on mount
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(28px)'
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 900ms ease, transform 900ms ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight: '100dvh' }}>

      {/* Background — mountain lion drama shot */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
      }} />

      {/* Overlay — 30% darker than before */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(105deg, rgba(12,11,9,0.88) 0%, rgba(12,11,9,0.72) 40%, rgba(12,11,9,0.30) 70%, rgba(12,11,9,0.10) 100%)',
      }} />

      {/* Thin gold top bar */}
      <div className="absolute top-0 left-0 right-0" style={{ height: '2px', background: 'linear-gradient(to right, var(--color-gold), transparent 70%)', zIndex: 2 }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 md:px-12 lg:px-24"
        style={{ marginLeft: 'clamp(0rem, 4vw, 6vw)', maxWidth: '680px', paddingTop: '68px' }}
      >
        <h1 style={{
          fontFamily: 'var(--font-hero)',
          fontSize: 'clamp(3rem, 6vw, 5.8rem)',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.02,
          letterSpacing: '-0.01em',
        }}>
          Your Trophy.<br />
          <span style={{ color: 'var(--color-gold)' }}>Preserved</span><br />
          for Generations.
        </h1>

        <div style={{ width: '52px', height: '2px', background: 'var(--color-gold)', margin: '28px 0' }} />

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1.05rem',
          color: 'rgba(237,232,220,0.78)',
          maxWidth: '420px',
          lineHeight: 1.75,
        }}>
          Family-run taxidermy for Utah and Wyoming hunters — built on craft and real attention to detail.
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

        {/* Subtle location badge — bottom left */}
        <div style={{ marginTop: '72px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '24px', height: '1px', background: 'var(--color-gold)', opacity: 0.6 }} />
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.14em',
            color: 'rgba(237,232,220,0.42)',
            textTransform: 'uppercase',
          }}>
            Washam, WY &nbsp;·&nbsp; Est. 2013
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ zIndex: 2 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.16em', color: 'rgba(237,232,220,0.35)', textTransform: 'uppercase' }}>scroll</span>
        <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, var(--color-gold), transparent)', opacity: 0.5 }} />
      </div>
    </section>
  )
}