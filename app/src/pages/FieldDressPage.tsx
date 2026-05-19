import { Link } from 'react-router'

const steps = [
  {
    num: '01',
    title: 'Make a Clean Kill Shot',
    body: 'Aim for the vitals, not the cape. A shot too high on the shoulder ruins the hide. If you\'re hunting for a shoulder mount, keep the bullet away from the neck and shoulders.',
  },
  {
    num: '02',
    title: 'Cool the Animal Immediately',
    body: 'Heat is the enemy. Get the body cavity open and cool as fast as possible. In warm weather, pack the cavity with ice. Don\'t let it sit in a truck bed for hours.',
  },
  {
    num: '03',
    title: 'Cut the Cape Correctly',
    body: 'For a shoulder mount, cut behind the front legs and around the body, leaving plenty of cape. Never cut up the throat or neck — leave extra hide, your taxidermist can trim but can\'t add.',
  },
  {
    num: '04',
    title: 'Protect the Antlers & Face',
    body: 'Don\'t drag by the antlers. Keep the face and ears away from rocks and brush. Damage to the face is very hard to repair on a mount.',
  },
  {
    num: '05',
    title: 'Freeze or Deliver Quickly',
    body: 'If you can\'t get to us within a day or two, freeze the cape in a plastic bag — no newspaper, no cardboard. Call us first and we\'ll walk you through it.',
  },
  {
    num: '06',
    title: 'Call Us Before You Go',
    body: 'Seriously — call Doug or Laura before your hunt if you have questions. Five minutes on the phone can save your mount. We\'re happy to help.',
  },
]

export default function FieldDressPage() {
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">FREE RESOURCE</p>
          <h1 className="section-heading-dark mt-2">How to Field Dress</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '14px', maxWidth: '520px', lineHeight: 1.75 }}>
            Proper handling in the field makes a real difference in the finished mount. Follow these steps and your animal will arrive in the best possible condition.
          </p>
        </div>
      </div>

      {/* Steps */}
      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[900px] mx-auto px-6 py-20 md:py-24">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '0 24px', paddingBottom: '40px', paddingTop: i > 0 ? '40px' : 0, borderTop: i > 0 ? '1px solid var(--color-border)' : 'none' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-gold)', opacity: 0.45, lineHeight: 1, paddingTop: '4px' }}>
                  {step.num}
                </div>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text)', letterSpacing: '0.04em' }}>
                    {step.title}
                  </h2>
                  <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', lineHeight: 1.78, marginTop: '10px', fontSize: '0.97rem' }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: 'var(--color-dark)', padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: 'var(--color-gold)', textTransform: 'uppercase', marginBottom: '16px' }}>QUESTIONS?</p>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-on-dark)', marginBottom: '24px' }}>
          Call Doug or Laura Before Your Hunt
        </h2>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:3073543355" className="btn-gold">307-354-3355</a>
          <Link to="/contact" className="btn-outline-dark">Send a Message</Link>
        </div>
      </section>
    </>
  )
}