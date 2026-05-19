import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EndStateSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      })
      tl.fromTo(content, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, 0)
      tl.to(content, { opacity: 0.3, duration: 0.25 }, 0.75)
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] flex items-center justify-center"
      style={{ backgroundColor: 'var(--color-dark)' }}>
      <div className="absolute pointer-events-none" style={{
        width: '400px', height: '400px',
        border: '1px solid rgba(212,146,28,0.08)', borderRadius: '50%',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      }} />

      <div ref={contentRef} className="relative z-10 flex flex-col items-center text-center px-6">
        <div style={{ width: '60px', height: '2px', background: 'var(--color-gold)', marginBottom: '24px' }} />
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--color-on-dark-muted)', textTransform: 'uppercase', marginBottom: '20px' }}>
          WILDCOUNTRY307
        </p>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 700, color: 'var(--color-on-dark)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          WILD COUNTRY TAXIDERMY
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-on-dark-muted)', marginTop: '10px' }}>
          Your Trophy. Preserved for Generations.
        </p>
        <div className="flex flex-wrap gap-4 justify-center" style={{ marginTop: '32px' }}>
          <button onClick={() => navigate('/work')} className="btn-gold">View Our Work</button>
          <button onClick={() => navigate('/contact')} className="btn-outline-dark">Get a Free Quote</button>
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-on-dark-muted)', letterSpacing: '0.08em', marginTop: '48px', opacity: 0.5 }}>
          &copy; 2026 Wild Country Taxidermy
        </p>
      </div>
    </section>
  )
}