import { Link } from 'react-router'

export default function FieldDressingSection() {
  return (
    <section style={{ backgroundColor: 'var(--color-dark)', position: 'relative', overflow: 'hidden' }}>

      {/* Background decorative — large watermark text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          userSelect: 'none',
          overflow: 'hidden',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(6rem, 20vw, 18rem)',
          fontWeight: 900,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'rgba(212,146,28,0.04)',
          whiteSpace: 'nowrap',
          lineHeight: 1,
        }}>
          FIELD GUIDE
        </span>
      </div>

      {/* Top gold rule */}
      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.25 }} />

      <div className="max-w-[800px] mx-auto px-6 py-24 md:py-32 relative z-10 text-center">

        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
          <div style={{ flex: 1, maxWidth: '60px', height: '1px', background: 'var(--color-gold)', opacity: 0.45 }} />
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.22em', color: 'var(--color-gold)', textTransform: 'uppercase', margin: 0 }}>
            FREE RESOURCE
          </p>
          <div style={{ flex: 1, maxWidth: '60px', height: '1px', background: 'var(--color-gold)', opacity: 0.45 }} />
        </div>

        {/* Headline */}
        <h2 style={{
          fontFamily: 'var(--font-hero)',
          fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
          fontWeight: 700,
          color: 'var(--color-on-dark)',
          lineHeight: 1.12,
          maxWidth: '680px',
          margin: '0 auto',
        }}>
          Good Field Care Starts Before You Leave Camp.
        </h2>

        {/* Body */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          color: 'var(--color-on-dark-muted)',
          lineHeight: 1.78,
          maxWidth: '520px',
          margin: '24px auto 0',
        }}>
          Proper handling in the field makes a real difference in the finished mount. Doug and Laura put together a free step-by-step guide that covers everything from the shot to the shop.
        </p>

        {/* CTA */}
        <div style={{ marginTop: '40px' }}>
          <button className="btn-gold" style={{ fontSize: '0.88rem', letterSpacing: '0.08em' }}>
            Download the Field Dressing Guide
          </button>
        </div>

        {/* Trust micro-copy */}
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.64rem',
          letterSpacing: '0.1em',
          color: 'rgba(138,120,96,0.6)',
          marginTop: '20px',
          textTransform: 'uppercase',
        }}>
          Free · No email required
        </p>
      </div>

      {/* Bottom gold rule */}
      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.25 }} />
    </section>
  )
}