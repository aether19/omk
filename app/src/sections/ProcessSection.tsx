const steps = [
  {
    number: '01',
    title: 'Bring It In',
    description: 'Drop off your animal and tell us what you remember about the hunt. We have a free field dressing guide if you want to prepare ahead of time.',
    image: 'https://wildcountry307.com/wp-content/uploads/2023/03/Slide-4.png',
    alt: 'Doug and Laura out in the field scouting',
  },
  {
    number: '02',
    title: 'The Craft',
    description: 'Doug and Laura work every mount from start to finish — sculpting, painting, and detailing until the pose matches the story you told them.',
    image: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250306_102239-473x1024.jpg',
    alt: 'Mount in progress on the shop floor',
  },
  {
    number: '03',
    title: 'Take It Home',
    description: 'We call when it\'s ready. Pickup in Washam, or we can arrange shipping anywhere in the country.',
    image: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg',
    alt: 'Finished award-winning fish habitat display',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" data-scroll-reveal style={{ backgroundColor: 'var(--color-surface-2)' }}>
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
        <p data-reveal className="section-eyebrow">PROCESS</p>
        <h2 data-reveal className="section-heading mt-2">How It Works</h2>

        <div className="relative mt-16">
          {/* Desktop connecting line */}
          <div
            className="hidden lg:block absolute"
            style={{
              top: '24px',
              left: '16.66%',
              right: '16.66%',
              height: '1px',
              background: 'var(--color-border)',
            }}
          >
            {/* Arrow markers */}
            <span
              className="absolute"
              style={{
                left: '50%',
                transform: 'translateX(-50%)',
                top: '-5px',
                color: 'var(--color-gold)',
                fontSize: '0.6rem',
              }}
            >
              &#9654;
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <div key={i} data-reveal className="text-center lg:text-left">
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 700,
                    color: 'var(--color-gold)',
                    lineHeight: 1.1,
                  }}
                >
                  {step.number}
                </span>
                <div
                  style={{
                    height: '1px',
                    background: 'var(--color-border)',
                    margin: '12px 0',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--color-text)',
                    textTransform: 'uppercase',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.65,
                  }}
                >
                  {step.description}
                </p>
                <div className="mt-6">
                  <img
                    src={step.image}
                    alt={step.alt}
                    className="w-full object-cover"
                    style={{
                      border: '1px solid var(--color-border)',
                      aspectRatio: step.number === '02' ? '3/4' : step.number === '03' ? '4/3' : '4/3',
                    }}
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider" aria-hidden="true">
        <span className="line" />
        <span className="diamond" />
        <span className="line" />
      </div>
    </section>
  );
}
