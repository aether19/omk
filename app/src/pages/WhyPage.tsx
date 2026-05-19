import { Link } from 'react-router'

const reasons = [
  {
    title: 'Hunters Who Know the Country',
    body: 'Doug and Laura hunt Wyoming and Utah high country. When you tell them about the shot, the terrain, the morning — they get it. That understanding shows up in every finished mount.',
    img: 'https://wildcountry307.com/wp-content/uploads/2023/03/Slide-4.png',
    icon: (
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        {/* mountain range */}
        <path d="M1 27 L9 12 L13 17 L17 8 L23 19 L26 14 L33 27Z"
          stroke="var(--color-gold)" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        {/* peak detail */}
        <path d="M17 8 L19 4 L21 8" stroke="var(--color-gold)" strokeWidth="1.2" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
  {
    title: 'Every Mount Done In-House',
    body: 'No outsourcing. No shipping your animal to a third party. Doug and Laura handle every piece personally from start to finish — sculpting, painting, detailing, mounting.',
    img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250306_102239-473x1024.jpg',
    icon: (
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        {/* hand holding tool / needle */}
        <path d="M10 26 C8 24 8 21 10 19 L19 9 C20 8 22 8 23 9 C24 10 24 12 23 13 L14 23 C13 24 11 25 10 26Z"
          stroke="var(--color-gold)" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        {/* needle eye */}
        <circle cx="22" cy="10" r="1.2" stroke="var(--color-gold)" strokeWidth="1.1" fill="none"/>
        {/* thread arc */}
        <path d="M10 19 C8 16 9 12 12 10 C15 8 19 9 20 12"
          stroke="var(--color-gold)" strokeWidth="1.1" strokeLinecap="round" fill="none" strokeDasharray="2 2"/>
      </svg>
    ),
  },
  {
    title: 'Competition Award-Winning Work',
    body: 'Multiple first and third place finishes at Wyoming taxidermy competitions across fish, big game, and habitat displays. The same craft goes into every client mount.',
    img: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg',
    icon: (
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        {/* star */}
        <path d="M17 3 L19.8 11 L28.5 11 L21.5 16 L24.2 24 L17 19 L9.8 24 L12.5 16 L5.5 11 L14.2 11 Z"
          stroke="var(--color-gold)" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        {/* base pedestal */}
        <path d="M13 26 L21 26" stroke="var(--color-gold)" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M17 23.5 L17 26" stroke="var(--color-gold)" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Honest Timelines',
    body: "We give you a real turnaround estimate when you drop off — not an optimistic one. And we stick to it. No surprises, no runaround.",
    img: 'https://wildcountry307.com/wp-content/uploads/2025/10/Screenshot-2025-10-25-090320-1024x342.png',
    icon: (
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        {/* clock face */}
        <circle cx="17" cy="16" r="11" stroke="var(--color-gold)" strokeWidth="1.5" fill="none"/>
        {/* hands */}
        <path d="M17 10 L17 16 L22 20" stroke="var(--color-gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        {/* crown top */}
        <path d="M14 5 L17 3 L20 5" stroke="var(--color-gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
]

export default function WhyPage() {
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">WHY WILD COUNTRY</p>
          <h1 className="section-heading-dark mt-2">The Difference You'll See<br />in the Finished Mount</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '14px', maxWidth: '520px', lineHeight: 1.75 }}>
            There are a lot of taxidermists. Here's what makes Wild Country different.
          </p>
        </div>
      </div>

      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24 space-y-24">
          {reasons.map((r, i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className={i % 2 === 1 ? 'order-1 lg:order-2' : ''}>
                <img src={r.img} alt={r.title} loading="lazy"
                  className="w-full object-cover"
                  style={{ maxHeight: '420px', border: '1px solid var(--color-border)' }} />
              </div>

              {/* Text */}
              <div className={i % 2 === 1 ? 'order-2 lg:order-1' : ''}>
                {/* Icon box + rule */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <div style={{
                    width: '58px',
                    height: '58px',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    backgroundColor: 'var(--color-surface)',
                  }}>
                    {r.icon}
                  </div>
                  <div style={{ height: '1px', flex: 1, background: 'var(--color-border)' }} />
                </div>

                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-text)',
                  letterSpacing: '0.03em',
                }}>
                  {r.title}
                </h2>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.78,
                  marginTop: '16px',
                  fontSize: '1rem',
                }}>
                  {r.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '0 24px 80px' }}>
          <Link to="/contact" className="btn-dark">Start Your Mount</Link>
        </div>
      </section>
    </>
  )
}
