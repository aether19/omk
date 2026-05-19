import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FieldDressingSection() {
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
          end: '+=130%',
          pin: true,
          scrub: 0.7,
        },
      })
      tl.fromTo(
        content.querySelectorAll('.fd-animate'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.3 },
        0
      )
      tl.to(
        content.querySelectorAll('.fd-animate'),
        { x: -60, opacity: 0, stagger: 0.03, duration: 0.25 },
        0.72
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] flex items-center overflow-hidden">
      <div className="absolute inset-0" style={{
        backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2023/03/Corrected-Slide-1.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(12,11,9,0.85) 0%, rgba(12,11,9,0.55) 50%, rgba(12,11,9,0.18) 100%)',
      }} />

      <div ref={contentRef} className="relative z-10 px-6 md:px-12 lg:px-20 max-w-[600px]"
        style={{ marginLeft: 'clamp(1rem, 5vw, 8vw)' }}>
        <p className="fd-animate" style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px',
        }}>FREE RESOURCE</p>

        <h2 className="fd-animate" style={{
          fontFamily: 'var(--font-hero)', fontSize: 'clamp(2rem, 4vw, 3.4rem)',
          fontWeight: 700, color: 'var(--color-on-dark)', lineHeight: 1.1, maxWidth: '480px',
        }}>
          Good Field Care Starts Before You Leave Camp.
        </h2>

        <p className="fd-animate" style={{
          fontFamily: 'var(--font-body)', fontSize: '1rem',
          color: 'rgba(237,232,220,0.70)', lineHeight: 1.7, maxWidth: '420px', marginTop: '20px',
        }}>
          Proper handling in the field makes a real difference in the finished mount. The free guide walks through every step.
        </p>

        <button className="fd-animate btn-gold" style={{ marginTop: '36px' }}>
          Download the Field Dressing Guide
        </button>
      </div>
    </section>
  )
}