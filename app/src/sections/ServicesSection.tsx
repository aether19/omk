import { Link } from 'react-router'

const services = [
  { name: 'Shoulder Mounts', description: 'Deer, elk, antelope, bighorn, and more. The classic wall mount, done with real attention to pose and expression.', price: 'From $XXX' },
  { name: 'Life-Size Mounts', description: 'Full-body habitat displays that put the animal back in its environment. Built to tell the whole story.', price: 'Ask for quote' },
  { name: 'Fish & Replicas', description: 'Skin-on mounts and replicas for nearly every freshwater species. Competition-quality finish available on request.', price: 'From $XXX' },
  { name: 'European Mounts', description: 'Skull and antler, clean and bold. A strong presentation at a price that makes sense.', price: 'From $XXX' },
  { name: 'Habitat Displays', description: 'Custom driftwood, rock, and natural habitat builds that turn a mount into a scene.', price: 'Ask for quote' },
  { name: 'Birds', description: 'Upland game, waterfowl, and turkey mounts handled with the same care as big game.', price: 'From $XXX' },
]

export default function ServicesSection() {
  return (
    <section id="services" data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
        <p data-reveal className="section-eyebrow">SERVICES</p>
        <h2 data-reveal className="section-heading mt-2">What We Do</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {services.map((service, i) => (
            <div key={i} data-reveal className="group p-6 transition-all duration-200"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-gold)'
                const name = e.currentTarget.querySelector('.service-name') as HTMLElement
                if (name) name.style.color = 'var(--color-green)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                const name = e.currentTarget.querySelector('.service-name') as HTMLElement
                if (name) name.style.color = 'var(--color-text)'
              }}
            >
              <h3 className="service-name transition-colors duration-200" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase' }}>
                {service.name}
              </h3>
              <p className="mt-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                {service.description}
              </p>
              <span className="block mt-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-gold)' }}>
                {service.price}
              </span>
            </div>
          ))}
        </div>

        <div data-reveal className="text-center mt-10">
          <Link to="/contact" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: 'var(--color-text)', borderBottom: '3px solid var(--color-gold)', padding: '8px 4px', textDecoration: 'none', display: 'inline-block' }}>
            Request a Quote
          </Link>
        </div>
      </div>

      <div className="section-divider" aria-hidden="true">
        <span className="line" /><span className="diamond" /><span className="line" />
      </div>
    </section>
  )
}