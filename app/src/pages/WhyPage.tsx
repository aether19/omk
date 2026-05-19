import { Link } from 'react-router'

const reasons = [
  {
    title: 'Hunters Who Know the Country',
    body: 'Doug and Laura hunt Wyoming and Utah high country. When you tell them about the shot, the terrain, the morning — they get it. That understanding shows up in every finished mount.',
    img: 'https://wildcountry307.com/wp-content/uploads/2023/03/Slide-4.png',
  },
  {
    title: 'Every Mount Done In-House',
    body: 'No outsourcing. No shipping your animal to a third party. Doug and Laura handle every piece personally from start to finish — sculpting, painting, detailing, mounting.',
    img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250306_102239-473x1024.jpg',
  },
  {
    title: 'Competition Award-Winning Work',
    body: 'Multiple first and third place finishes at Wyoming taxidermy competitions across fish, big game, and habitat displays. The same craft goes into every client mount.',
    img: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg',
  },
  {
    title: 'Honest Timelines',
    body: "We give you a real turnaround estimate when you drop off — not an optimistic one. And we stick to it. No surprises, no runaround.",
    img: 'https://wildcountry307.com/wp-content/uploads/2025/10/Screenshot-2025-10-25-090320-1024x342.png',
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
            <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? '' : ''}`}>
              <div className={i % 2 === 1 ? 'order-1 lg:order-2' : ''}>
                <img src={r.img} alt={r.title} loading="lazy"
                  className="w-full object-cover"
                  style={{ maxHeight: '420px', border: '1px solid var(--color-border)' }} />
              </div>
              <div className={i % 2 === 1 ? 'order-2 lg:order-1' : ''}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-gold)', opacity: 0.35, lineHeight: 1, transform: 'rotate(-1.5deg)', display: 'inline-block' }}>
                    0{i + 1}
                  </span>
                  <div style={{ height: '1px', flex: 1, background: 'var(--color-border)' }} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text)', letterSpacing: '0.03em' }}>
                  {r.title}
                </h2>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', lineHeight: 1.78, marginTop: '16px', fontSize: '1rem' }}>
                  {r.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '0 24px 80px' }}>
          <Link to="/contact" className="btn-gold">Start Your Mount</Link>
        </div>
      </section>
    </>
  )
}