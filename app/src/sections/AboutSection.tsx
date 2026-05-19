export default function AboutSection() {
  return (
    <section id="about" data-scroll-reveal style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Photo */}
          <div data-reveal className="relative order-2 lg:order-1">
            <div style={{ border: '2px solid var(--color-border)', padding: '4px' }}>
              <img src="https://wildcountry307.com/wp-content/uploads/2025/10/Screenshot-2025-10-25-090320-1024x342.png"
                alt="Wild Country Taxidermy shop interior" className="w-full object-cover"
                style={{ aspectRatio: '16/6' }} loading="lazy" />
              <div className="absolute hidden md:block" style={{ bottom: '-20px', left: '-20px', width: '140px', border: '1px solid var(--color-gold)', boxShadow: '0 8px 32px rgba(12,11,9,0.22)', background: 'var(--color-bg)', padding: '3px' }}>
                <img src="https://wildcountry307.com/wp-content/uploads/2023/02/118196281_10223000827038280_6612351799532831131_n-300x225.jpg"
                  alt="Doug and Laura Watts" className="w-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" />
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className="order-1 lg:order-2">
            <p data-reveal className="section-eyebrow">ABOUT</p>
            <h2 data-reveal className="section-heading mt-2">We're Hunters First.</h2>
            <div className="mt-6 space-y-4" style={{ maxWidth: '520px' }}>
              <p data-reveal style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', lineHeight: 1.7 }}>
                Doug and Laura Watts have hunted the Utah and Wyoming high country for years. They started Wild Country Taxidermy because they knew what a hunter actually wants — something that tells the story of that hunt, not just a head on a wall.
              </p>
              <p data-reveal style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', lineHeight: 1.7 }}>
                Both professionally trained, they handle every piece themselves. No outsourcing, no shortcuts. Located near Flaming Gorge Reservoir in Washam Wyoming, right in the heart of the country they hunt.
              </p>
            </div>
            <div data-reveal className="flex flex-wrap gap-4 mt-8" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-muted)', letterSpacing: '0.08em' }}>
              <span>PROFESSIONALLY TRAINED</span><span>&middot;</span>
              <span>FAMILY-RUN</span><span>&middot;</span>
              <span>WYOMING LICENSED</span>
            </div>
          </div>
        </div>
      </div>
      <div className="section-divider" aria-hidden="true">
        <span className="line" /><span className="diamond" /><span className="line" />
      </div>
    </section>
  )
}