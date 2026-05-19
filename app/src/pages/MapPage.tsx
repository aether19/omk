import { Link } from 'react-router'

export default function MapPage() {
  return (
    <>
      <div className="page-hero">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="section-eyebrow-dark">FIND US</p>
          <h1 className="section-heading-dark mt-2">Map & Location</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark-muted)', marginTop: '14px', maxWidth: '480px', lineHeight: 1.75 }}>
            Located near Flaming Gorge Reservoir in Washam, Wyoming. Open 7 days by appointment.
          </p>
        </div>
      </div>

      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Map embed */}
            <div className="lg:col-span-2" style={{ border: '1px solid var(--color-border)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.186025957553!2d-109.70929008464947!3d40.99930137930173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87500f7767597277%3A0x657473ba9ee3f5d1!2s3%20Willow%20Creek%20Cir%2C%20Green%20River%2C%20WY%2082935!5e0!3m2!1sen!2sus!4v1679059464395!5m2!1sen!2sus"
                width="100%" height="480" style={{ border: 0, display: 'block' }}
                allowFullScreen={false} loading="lazy" title="Wild Country Taxidermy location"
              />
            </div>

            {/* Info panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { label: 'Primary Location', lines: ['Washam, Wyoming', 'Near Flaming Gorge Reservoir'] },
                { label: 'Secondary Location', lines: ['Manila, Utah'] },
                { label: 'Phone', lines: ['307-354-3355'] },
                { label: 'Email', lines: ['Info@wildcountry307.com'] },
                { label: 'Hours', lines: ['Open 7 days', 'By appointment only'] },
              ].map((block, i) => (
                <div key={i} style={{ borderLeft: '2px solid var(--color-gold)', paddingLeft: '16px' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '6px' }}>
                    {block.label}
                  </p>
                  {block.lines.map((line, j) => (
                    <p key={j} style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)', lineHeight: 1.55 }}>{line}</p>
                  ))}
                </div>
              ))}

              <Link to="/contact" className="btn-dark" style={{ textAlign: 'center', marginTop: '8px' }}>
                Book an Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}