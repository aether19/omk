export default function FieldDressingSection() {
  return (
    <section style={{ backgroundColor: 'var(--color-dark)', position: 'relative' }}>
      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.25 }} />

      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ minHeight: '560px' }}>

          {/* Left — text content */}
          <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 py-20 lg:py-24 order-2 lg:order-1">

            {/* Eyebrow */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '28px' }}>
              <div style={{ width: '32px', height: '1px', background: 'var(--color-gold)', opacity: 0.6 }} />
              <p style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.66rem',
                letterSpacing: '0.22em', color: 'var(--color-gold)',
                textTransform: 'uppercase', margin: 0,
              }}>
                FREE RESOURCE
              </p>
            </div>

            {/* Headline */}
            <h2 style={{
              fontFamily: 'var(--font-hero)',
              fontSize: 'clamp(1.9rem, 3.5vw, 3rem)',
              fontWeight: 700,
              color: 'var(--color-on-dark)',
              lineHeight: 1.12,
              maxWidth: '480px',
            }}>
              Good Field Care Starts Before You Leave Camp.
            </h2>

            {/* Body */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.97rem',
              color: 'var(--color-on-dark-muted)',
              lineHeight: 1.8,
              maxWidth: '440px',
              marginTop: '20px',
            }}>
              Proper handling in the field makes a real difference in the finished mount. Doug and Laura put together a free step-by-step guide that covers everything from the shot to the shop.
            </p>

            {/* CTA */}
            <div style={{ marginTop: '36px', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <button className="btn-gold" style={{ fontSize: '0.85rem', letterSpacing: '0.07em' }}>
                Download the Field Dressing Guide
              </button>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                letterSpacing: '0.1em', color: 'rgba(138,120,96,0.55)',
                textTransform: 'uppercase',
              }}>
                Free · No signup
              </span>
            </div>
          </div>

          {/* Right — image */}
          <div className="relative order-1 lg:order-2" style={{ minHeight: '340px', overflow: 'hidden' }}>
            <img
              src="https://wildcountry307.com/wp-content/uploads/2023/03/Slide-4.png"
              alt="Doug and Laura scouting in the Wyoming backcountry"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
              }}
              loading="lazy"
            />
            {/* Gradient fade toward text on desktop */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, var(--color-dark) 0%, rgba(10,9,7,0.3) 30%, rgba(10,9,7,0.05) 100%)',
            }} className="hidden lg:block" />
            {/* Gradient fade on mobile (top) */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, var(--color-dark) 0%, rgba(10,9,7,0.15) 30%, rgba(10,9,7,0.0) 100%)',
            }} className="lg:hidden" />
          </div>

        </div>
      </div>

      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.25 }} />
    </section>
  )
}