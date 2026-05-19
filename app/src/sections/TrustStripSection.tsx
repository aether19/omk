export default function TrustStripSection() {
  const stats = [
    { number: '12+', label: 'Species' },
    { number: 'Competition', label: 'Award Mounts' },
    { number: 'Open 7 Days', label: 'By Appointment' },
    { number: 'Family-Run', label: 'Since 2013' },
  ]

  return (
    <section data-scroll-reveal style={{ backgroundColor: 'var(--color-dark)' }}>
      <div className="max-w-[1280px] mx-auto px-6 py-14 md:py-18">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} data-reveal className={`flex flex-col items-center text-center py-8 ${i < stats.length - 1 ? 'md:border-r md:border-[var(--color-dark-border)]' : ''}`}>
              <div style={{ width: '100%', height: '2px', background: 'var(--color-gold)', marginBottom: '16px' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3.4rem)', fontWeight: 700, color: 'var(--color-gold)', lineHeight: 1.1 }}>
                {stat.number}
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-on-dark-muted)', marginTop: '6px' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}