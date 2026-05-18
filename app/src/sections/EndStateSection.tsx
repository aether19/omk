import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EndStateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Phase 1: Entrance (0-30%)
      tl.fromTo(
        content,
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3 },
        0
      );

      // Phase 2: Settle (30-70%) - hold

      // Phase 3: Exit (70-100%)
      tl.to(
        content,
        { opacity: 0.3, duration: 0.25 },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Watermark circle */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          border: '1px solid rgba(26,18,8,0.06)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        {/* Gold rule */}
        <div
          style={{
            width: '60px',
            height: '1px',
            background: 'var(--color-gold)',
            marginBottom: '24px',
          }}
        />

        {/* Small wordmark */}
        <p
          className="mb-6"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
          }}
        >
          WILDCOUNTRY307
        </p>

        {/* Main lockup */}
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            fontWeight: 700,
            color: 'var(--color-text)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          WILD COUNTRY TAXIDERMY
        </h2>

        <p
          className="mt-3"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: 'var(--color-text-muted)',
          }}
        >
          Your Trophy. Preserved for Generations.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <button
            onClick={() => handleNavClick('#work')}
            className="cursor-pointer transition-opacity duration-200 hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-green)',
              color: 'var(--color-nav-text)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              padding: '10px 24px',
              border: 'none',
            }}
          >
            View Our Work
          </button>
          <button
            onClick={() => handleNavClick('#contact')}
            className="cursor-pointer transition-all duration-200 hover:bg-[var(--color-green)] hover:text-[var(--color-nav-text)]"
            style={{
              backgroundColor: 'transparent',
              color: 'var(--color-green)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              padding: '10px 24px',
              border: '2px solid var(--color-green)',
            }}
          >
            Get a Free Quote
          </button>
        </div>

        {/* Copyright */}
        <p
          className="mt-12"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--color-text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          &copy; 2026 Wild Country Taxidermy
        </p>
      </div>
    </section>
  );
}
