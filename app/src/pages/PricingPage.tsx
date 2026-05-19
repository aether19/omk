import { Link } from 'react-router'

const pricingGroups = [
  {
    category: 'Deer & Elk',
    items: [
      { name: 'Deer Shoulder Mount', price: 'From $500' },
      { name: 'Elk Shoulder Mount', price: 'From $750' },
      { name: 'Antelope Shoulder Mount', price: 'From $450' },
      { name: 'Bighorn Sheep Shoulder', price: 'From $700' },
      { name: 'Elk Life-Size', price: 'Quote required' },
      { name: 'Deer Life-Size', price: 'Quote required' },
    ],
  },
  {
    category: 'Fish & Replicas',
    items: [
      { name: 'Skin-On Mount', price: 'From $12/inch' },
      { name: 'Replica Mount', price: 'From $14/inch' },
      { name: 'Habitat Display', price: 'Quote required' },
      { name: 'Driftwood Display', price: 'Quote required' },
    ],
  },
  {
    category: 'Predators & Large Game',
    items: [
      { name: 'Mountain Lion Shoulder', price: 'From $700' },
      { name: 'Mountain Lion Life-Size', price: 'Quote required' },
      { name: 'Bear Rug', price: 'Quote required' },
      { name: 'Bear Life-Size', price: 'Quote required' },
    ],
  },
  {
    category: 'European Mounts',
    items: [
      { name: 'Deer European', price: 'From $200' },
      { name: 'Elk European', price: 'From $280' },
      { name: 'Bighorn Sheep European', price: 'From $300' },
      { name: 'Moose European', price: 'From $320' },
    ],
  },
  {
    category: 'Birds & Small Game',
    items: [
      { name: 'Turkey Full Strut', price: 'From $350' },
      { name: 'Upland Birds', price: 'From $200' },
      { name: 'Waterfowl', price: 'From $220' },
      { name: 'Badger / Small Game', price: 'Quote required' },
    ],
  },
  {
    category: 'Custom & Habitat',
    items: [
      { name: 'Rock & Habitat Base', price: 'Quote required' },
      { name: 'Custom Driftwood', price: 'Quote required' },
      { name: 'Competition Prep', price: 'Quote required' },
      { name: 'Rush Service', price: '+20% surcharge' },
    ],
  },
]

export default function PricingPage() {
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">PRICING</p>
          <h1 className="section-heading-dark mt-2">Transparent Pricing</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '14px', maxWidth: '520px', lineHeight: 1.75 }}>
            Starting prices listed below. Final quotes depend on pose, habitat, and condition of your animal. Contact us for an exact number.
          </p>
        </div>
      </div>

      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingGroups.map((group, gi) => (
              <div key={gi} style={{ border: '1px solid var(--color-border)', padding: '28px 24px', backgroundColor: 'var(--color-surface)' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.88rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gold)', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--color-border)' }}>
                  {group.category}
                </h2>
                <div className="space-y-3">
                  {group.items.map((item, ii) => (
                    <div key={ii} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-text)', lineHeight: 1.4 }}>{item.name}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: item.price.includes('Quote') ? 'var(--color-text-muted)' : 'var(--color-green)', whiteSpace: 'nowrap', letterSpacing: '0.04em' }}>{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '60px', padding: '32px', backgroundColor: 'var(--color-dark)', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', color: 'var(--color-on-dark)', letterSpacing: '0.04em' }}>Need an exact quote?</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-on-dark-muted)', marginTop: '4px' }}>Tell us about your animal and we'll get back to you within 24 hours.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-gold">Get a Quote</Link>
              <a href="tel:3073543355" className="btn-outline-dark">307-354-3355</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}