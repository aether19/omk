const reviews = [
  {
    quote: "Doug and Laura did an incredible job on my bull elk. The expression he captured is exactly what I remember from that morning. I've had mounts done all over Utah and Wyoming — this is the best work I've seen.",
    author: "Tyler M.",
    location: "Salt Lake City, UT",
    mount: "Bull Elk · Shoulder Mount",
    initials: "TM",
  },
  {
    quote: "My brown trout habitat display won first place at the Wyoming show. Laura asked about the water conditions, the light, what time of morning it was. That attention to detail shows in every inch of the finished piece.",
    author: "Mark S.",
    location: "Green River, WY",
    mount: "Brown Trout · Habitat Display — 1st Place",
    initials: "MS",
  },
  {
    quote: "These folks hunt the same country we do. When I described the terrain and the shot, they understood the whole story. The mule deer mount tells it better than any photo I could ever take.",
    author: "Jim H.",
    location: "Vernal, UT",
    mount: "Mule Deer · Shoulder Mount",
    initials: "JH",
  },
]

export default function ReviewsSection() {
  return (
    <section data-scroll-reveal style={{ backgroundColor: 'var(--color-dark)' }}>
      {/* Top rule */}
      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.3 }} />

      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-28">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4" data-reveal>
          <div>
            <p className="section-eyebrow-dark">CLIENT STORIES</p>
            <h2 className="section-heading-dark mt-2">What Hunters Say</h2>
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1,2,3,4,5].map(s => (
              <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold)">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-on-dark-muted)', marginLeft: '10px', letterSpacing: '0.08em', alignSelf: 'center' }}>
              5.0 AVERAGE
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: 'var(--color-dark-border)' }}>
          {reviews.map((review, i) => (
            <div
              key={i}
              data-reveal
              style={{
                backgroundColor: 'var(--color-dark-surface)',
                padding: '40px 32px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Large decorative quote */}
              <div style={{
                fontFamily: 'Georgia, serif',
                fontSize: '7rem',
                lineHeight: 0.7,
                color: 'var(--color-gold)',
                opacity: 0.12,
                position: 'absolute',
                top: '24px',
                left: '28px',
                userSelect: 'none',
                pointerEvents: 'none',
              }}>"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="13" height="13" viewBox="0 0 24 24" fill="var(--color-gold)">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Quote text */}
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.97rem',
                color: 'rgba(237,232,220,0.82)',
                lineHeight: 1.78,
                fontStyle: 'italic',
                flex: 1,
              }}>
                "{review.quote}"
              </p>

              {/* Divider */}
              <div style={{ height: '1px', background: 'var(--color-dark-border)', margin: '28px 0 20px' }} />

              {/* Author row */}
              <div className="flex items-center gap-4">
                {/* Initials avatar */}
                <div style={{
                  width: '42px', height: '42px',
                  borderRadius: '50%',
                  border: '1px solid var(--color-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  background: 'rgba(212,146,28,0.08)',
                }}>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gold)', letterSpacing: '0.04em' }}>
                    {review.initials}
                  </span>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-on-dark)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {review.author}
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-on-dark-muted)', letterSpacing: '0.08em', marginTop: '2px' }}>
                    {review.location}
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: 'var(--color-gold)', letterSpacing: '0.06em', marginTop: '3px', opacity: 0.8 }}>
                    {review.mount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)', opacity: 0.2 }} />
    </section>
  )
}