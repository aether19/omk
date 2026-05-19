import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const bottomStripRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const strip = bottomStripRef.current
    if (!section || !content || !strip) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([content, strip], { clearProps: 'all' })
          },
        },
      })

      tl.fromTo(
        content.querySelectorAll('.hero-animate'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.3 },
        0
      )
      tl.fromTo(strip, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.1)
      tl.to(content.querySelectorAll('.hero-animate'), { opacity: 0, y: -20, stagger: 0.03, duration: 0.25 }, 0.75)
      tl.to(strip, { y: 40, opacity: 0, duration: 0.25 }, 0.75)
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />

      {/* Overlay — darker, more dramatic */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(12,11,9,0.82) 0%, rgba(12,11,9,0.60) 35%, rgba(12,11,9,0.18) 60%, rgba(12,11,9,0.04) 75%)',
      }} />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 px-6 md:px-12 lg:px-20 max-w-[640px] pt-[64px]"
        style={{ marginLeft: 'clamp(1rem, 5vw, 8vw)' }}>

        <p className="hero-animate" style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '8px',
        }}>
          WASHAM, WYOMING &middot; EST. 2013
        </p>

        <p className="hero-animate" style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.14em',
          color: 'rgba(237,232,220,0.45)', marginBottom: '0',
        }}>
          41.0&deg;N &nbsp; 109.7&deg;W
        </p>

        {/* Gold rule */}
        <div className="hero-animate" style={{ width: '40px', height: '2px', background: 'var(--color-gold)', margin: '20px 0' }} />

        <h1 className="hero-animate hero-headline" style={{ color: 'var(--color-on-dark)' }}>
          Your Trophy.<br />Preserved for<br />Generations.
        </h1>

        <p className="hero-animate" style={{
          fontFamily: 'var(--font-body)', fontSize: '1rem',
          color: 'rgba(237,232,220,0.72)', maxWidth: '400px', marginTop: '20px', lineHeight: 1.7,
        }}>
          Family-run taxidermy for Utah and Wyoming hunters — built on craft and real attention to detail.
        </p>

        <div className="hero-animate flex flex-wrap gap-4" style={{ marginTop: '36px' }}>
          <button onClick={() => navigate('/work')} className="btn-gold">
            View Our Work
          </button>
          <button onClick={() => navigate('/contact')} className="btn-outline-dark">
            Get a Free Quote
          </button>
        </div>
      </div>

      {/* Bottom strip */}
      <div ref={bottomStripRef} className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-6 md:gap-10"
        style={{ background: 'rgba(12,11,9,0.72)', borderTop: '1px solid rgba(212,146,28,0.2)', height: '44px' }}>
        {['Open 7 Days by Appointment', '307-354-3355', 'Washam, WY · Manila, UT'].map((text, i) => (
          <span key={i} className="flex items-center gap-6 md:gap-10">
            {i > 0 && (
              <span className="hidden md:inline" style={{ color: 'rgba(212,146,28,0.35)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>|</span>
            )}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.08em', color: 'rgba(237,232,220,0.55)' }}>
              {text}
            </span>
          </span>
        ))}
      </div>
    </section>
  )
}