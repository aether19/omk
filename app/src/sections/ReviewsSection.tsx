const reviews = [
  {
    quote: "Doug and Laura did an incredible job on my bull elk. The expression he captured is exactly what I remember from that morning. I've had mounts done all over Utah and Wyoming — this is the best work I've seen.",
    author: "Tyler M.",
    location: "Salt Lake City, UT",
    mount: "Bull Elk · Shoulder Mount",
  },
  {
    quote: "My brown trout habitat display won first place at the Wyoming show. Laura asked about the water conditions, the light, what time of morning it was. That attention to detail shows in every inch of the finished piece.",
    author: "Mark S.",
    location: "Green River, WY",
    mount: "Brown Trout · Habitat Display — 1st Place",
  },
  {
    quote: "These folks hunt the same country we do. When I described the terrain and the shot, they understood the whole story. The mule deer mount tells it better than any photo I could ever take.",
    author: "Jim H.",
    location: "Vernal, UT",
    mount: "Mule Deer · Shoulder Mount",
  },
]

export default function ReviewsSection() {
  return (
    <section className="grain-dark" style={{ backgroundColor: 'var(--color-dark)', display: 'block', width: '100%' }}>
      {/* Fix 2c: pb increased ~60% — pb-16 md:pb-20 → pb-24 md:pb-32 */}
      <div className="max-w-[1280px] mx-auto px-6 pt-24 md:pt-32 pb-24 md:pb-32">

        {/* Header */}
        <div style={{ marginBottom: '52px' }}>
          <p className="section-eyebrow-dark">CLIENT STORIES</p>
          <h2 className="section-heading-dark mt-2">What Hunters Say</h2>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: 'var(--color-dark-border)' }}>
          {reviews.map((review, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'var(--color-dark-surface)',
                padding: '36px 32px 36px 36px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                borderLeft: '3px solid #C8941F',
              }}
            >
              {/* Stars — plain text, small, above quote */}
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#C8941F',
                letterSpacing: '0.12em',
                marginBottom: '16px',
              }}>★★★★★</p>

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
              <div style={{ height: '1px', background: 'var(--color-dark-border)', margin: '24px 0 18px' }} />

              {/* Author */}
              <div>
                <p style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  color: 'var(--color-on-dark)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  {review.author}
                </p>
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--color-on-dark-muted)',
                  letterSpacing: '0.08em',
                  marginTop: '3px',
                }}>
                  {review.location}
                </p>
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.63rem',
                  color: '#C8941F',
                  letterSpacing: '0.06em',
                  marginTop: '3px',
                  opacity: 0.85,
                }}>
                  {review.mount}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
