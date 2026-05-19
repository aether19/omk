const reviews = [
  {
    text: "Doug did an incredible job on my bull elk. The expression he captured is exactly what I remember from that morning. I've had mounts done all over Utah and Wyoming — this is the best work I've seen.",
    author: "Tyler M.",
    location: "Salt Lake City, UT",
    species: "Bull Elk Shoulder Mount",
  },
  {
    text: "Laura's brown trout habitat display won first place at the Wyoming show. She asked about the water conditions, the light, what time of morning it was. That attention to detail shows in the finished piece.",
    author: "Mark S.",
    location: "Green River, WY",
    species: "Brown Trout Habitat Display",
  },
  {
    text: "These folks actually hunt the same country we do. When I told them about the shot, they understood everything. The mule deer mount tells the story better than any photo I could take.",
    author: "Jim H.",
    location: "Vernal, UT",
    species: "Mule Deer Shoulder Mount",
  },
]

export default function ReviewsSection() {
  return (
    <section data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-28">
        <div className="text-center mb-14" data-reveal>
          <p className="section-eyebrow">CLIENT STORIES</p>
          <h2 className="section-heading mt-2">What Hunters Say</h2>
          <div style={{ width: '48px', height: '2px', background: 'var(--color-gold)', margin: '20px auto 0' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              data-reveal
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                padding: '32px 28px',
                position: 'relative',
              }}
            >
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: '20px', right: '24px',
                fontFamily: 'var(--font-hero)',
                fontSize: '4rem', lineHeight: 1,
                color: 'var(--color-gold)', opacity: 0.18,
                userSelect: 'none',
              }}>"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-gold)">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)', lineHeight: 1.7, fontStyle: 'italic' }}>
                "{review.text}"
              </p>

              <div style={{ height: '1px', background: 'var(--color-border)', margin: '20px 0' }} />

              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {review.author}
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-text-muted)', letterSpacing: '0.08em', marginTop: '2px' }}>
                {review.location}
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-gold)', letterSpacing: '0.06em', marginTop: '4px' }}>
                {review.species}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider" aria-hidden="true">
        <span className="line" /><span className="diamond" /><span className="line" />
      </div>
    </section>
  )
}
