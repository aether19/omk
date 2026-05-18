const services = [
  {
    name: 'Shoulder Mounts',
    description: 'Deer, elk, antelope, bighorn, and more. The classic wall mount, done with real attention to pose and expression.',
    price: 'From $XXX',
  },
  {
    name: 'Life-Size Mounts',
    description: 'Full-body habitat displays that put the animal back in its environment. Built to tell the whole story.',
    price: 'Ask for quote',
  },
  {
    name: 'Fish & Replicas',
    description: 'Skin-on mounts and replicas for nearly every freshwater species. Competition-quality finish available on request.',
    price: 'From $XXX',
  },
  {
    name: 'European Mounts',
    description: 'Skull and antler, clean and bold. A strong presentation at a price that makes sense.',
    price: 'From $XXX',
  },
  {
    name: 'Habitat Displays',
    description: 'Custom driftwood, rock, and natural habitat builds that turn a mount into a scene.',
    price: 'Ask for quote',
  },
  {
    name: 'Birds',
    description: 'Upland game, waterfowl, and turkey mounts handled with the same care as big game.',
    price: 'From $XXX',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Gold top rule - contained */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div style={{ height: '1px', background: 'var(--color-gold)', opacity: 0.5 }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
        <p data-reveal className="section-eyebrow">SERVICES</p>
        <h2 data-reveal className="section-heading mt-2">What We Do</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {services.map((service, i) => (
            <div
              key={i}
              data-reveal
              className="group p-6 transition-all duration-180"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-green)';
                const name = e.currentTarget.querySelector('.service-name') as HTMLElement;
                if (name) name.style.color = 'var(--color-green)';
                const price = e.currentTarget.querySelector('.service-price') as HTMLElement;
                if (price) price.style.color = 'var(--color-leather)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                const name = e.currentTarget.querySelector('.service-name') as HTMLElement;
                if (name) name.style.color = 'var(--color-text)';
                const price = e.currentTarget.querySelector('.service-price') as HTMLElement;
                if (price) price.style.color = 'var(--color-gold)';
              }}
            >
              <h3
                className="service-name transition-colors duration-180"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                  textTransform: 'uppercase',
                }}
              >
                {service.name}
              </h3>
              <p
                className="mt-3"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.6,
                }}
              >
                {service.description}
              </p>
              <span
                className="service-price block mt-4 transition-colors duration-180"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--color-gold)',
                }}
              >
                {service.price}
              </span>
            </div>
          ))}
        </div>

        {/* See Full Pricing link */}
        <div data-reveal className="text-center mt-10">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block no-underline transition-all duration-200"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.9rem',
              color: 'var(--color-text)',
              borderBottom: '3px solid var(--color-gold)',
              padding: '8px 4px',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'var(--color-surface)';
              (e.target as HTMLElement).style.borderBottomColor = 'transparent';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'transparent';
              (e.target as HTMLElement).style.borderBottomColor = 'var(--color-gold)';
            }}
          >
            See Full Pricing
          </a>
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
