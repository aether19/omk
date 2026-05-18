import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bottomStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const strip = bottomStripRef.current;
    if (!section || !content || !strip) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([content, strip], { clearProps: 'all' });
          },
        },
      });

      // Entrance phase (0-30%)
      tl.fromTo(
        content.querySelectorAll('.hero-animate'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.3 },
        0
      );

      tl.fromTo(
        strip,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
        0.1
      );

      // Settle phase (30-70%) - content holds, subtle bg drift

      // Exit phase (70-100%)
      tl.to(
        content.querySelectorAll('.hero-animate'),
        { opacity: 0, y: -20, stagger: 0.03, duration: 0.25 },
        0.75
      );

      tl.to(
        strip,
        { y: 40, opacity: 0, duration: 0.25 },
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
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Left gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(242, 235, 217, 0.88) 0%, rgba(242, 235, 217, 0.60) 30%, rgba(242, 235, 217, 0.10) 55%, rgba(242, 235, 217, 0.00) 70%)',
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 md:px-12 lg:px-20 max-w-[600px] pt-[60px]"
        style={{ marginLeft: 'clamp(1rem, 5vw, 8vw)' }}
      >
        {/* Eyebrow */}
        <p
          className="hero-animate section-eyebrow"
          style={{ marginBottom: '4px' }}
        >
          WASHAM, WYOMING &middot; EST. 2013
        </p>

        {/* Coordinates */}
        <p
          className="hero-animate"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            color: 'var(--color-text-muted)',
            marginTop: '4px',
          }}
        >
          41.0&deg;N &nbsp; 109.7&deg;W
        </p>

        {/* Gold rule */}
        <div
          className="hero-animate"
          style={{
            width: '40px',
            height: '1px',
            background: 'var(--color-gold)',
            margin: '16px 0',
          }}
        />

        {/* Headline */}
        <h1 className="hero-animate hero-headline">
          Your Trophy.<br />Preserved for Generations.
        </h1>

        {/* Body */}
        <p
          className="hero-animate"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            maxWidth: '420px',
            marginTop: '20px',
            lineHeight: 1.65,
          }}
        >
          Family-run taxidermy for Utah and Wyoming hunters, built on craft and real attention to detail.
        </p>

        {/* CTAs */}
        <div className="hero-animate flex flex-wrap gap-4" style={{ marginTop: '32px' }}>
          <button
            onClick={() => handleNavClick('#work')}
            className="cursor-pointer transition-opacity duration-200 hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-green)',
              color: 'var(--color-nav-text)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.85rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              padding: '12px 28px',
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
              fontSize: '0.85rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              padding: '12px 28px',
              border: '2px solid var(--color-green)',
            }}
          >
            Get a Free Quote
          </button>
        </div>
      </div>

      {/* Bottom data strip */}
      <div
        ref={bottomStripRef}
        className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-6 md:gap-10"
        style={{
          background: 'rgba(221, 208, 181, 0.7)',
          height: '40px',
        }}
      >
        {[
          'Open 7 Days by Appointment',
          '307-354-3355',
          'Washam, WY \u00b7 Manila, UT',
        ].map((text, i) => (
          <span key={i} className="flex items-center gap-6 md:gap-10">
            {i > 0 && (
              <span
                className="hidden md:inline"
                style={{
                  color: 'var(--color-text-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                }}
              >
                |
              </span>
            )}
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.06em',
                color: 'var(--color-text-muted)',
              }}
            >
              {text}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
