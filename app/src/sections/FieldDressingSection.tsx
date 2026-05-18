import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FieldDressingSection() {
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
          end: '+=130%',
          pin: true,
          scrub: 0.7,
        },
      });

      // Phase 1: Entrance (0-30%)
      tl.fromTo(
        content.querySelectorAll('.fd-animate'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.3 },
        0
      );

      // Phase 2: Settle (30-70%) - hold

      // Phase 3: Exit (70-100%)
      tl.to(
        content.querySelectorAll('.fd-animate'),
        { x: -60, opacity: 0, stagger: 0.03, duration: 0.25 },
        0.72
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://wildcountry307.com/wp-content/uploads/2023/03/Corrected-Slide-1.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Warm gradient overlay - left-aligned */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(242, 235, 217, 0.75) 0%, rgba(242, 235, 217, 0.45) 50%, rgba(242, 235, 217, 0.20) 100%)',
        }}
      />

      {/* Content - left-aligned */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 md:px-12 lg:px-20 max-w-[600px]"
        style={{ marginLeft: 'clamp(1rem, 5vw, 8vw)' }}
      >
        <p className="fd-animate section-eyebrow">FREE RESOURCE</p>

        <h2
          className="fd-animate section-heading mt-2"
          style={{ maxWidth: '480px' }}
        >
          Good Field Care Starts Before You Leave Camp.
        </h2>

        <p
          className="fd-animate mt-4"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
            maxWidth: '420px',
          }}
        >
          Proper handling in the field makes a real difference in the finished mount. The free guide walks through every step.
        </p>

        <button
          className="fd-animate mt-8 cursor-pointer transition-opacity duration-200 hover:opacity-90"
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
          Download the Field Dressing Guide
        </button>
      </div>
    </section>
  );
}
