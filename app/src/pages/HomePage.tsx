import { Link } from 'react-router'
import HeroSection from '../sections/HeroSection'
import ReviewsSection from '../sections/ReviewsSection'
import ContactSection from '../sections/ContactSection'

// top-left large | top-right B | top-right C | bottom 4
const galleryMain   = { src: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231229_152540-1-910x1024.jpg', alt: 'Bull elk shoulder mount', species: 'Bull Elk', type: 'Shoulder Mount' }
const galleryTopR1  = { src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg', alt: 'Award-winning fish habitat — 1st place Wyoming', species: 'Fish Habitat', type: '1st Place — Wyoming Show' }
const galleryTopR2  = { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250203_094907-576x1024.jpg', alt: 'Bighorn sheep shoulder mount', species: 'Bighorn Sheep', type: 'Shoulder Mount' }
const galleryBottom = [
  { src: 'https://wildcountry307.com/wp-content/uploads/2024/01/Resized_20231212_161108-1-768x1024.jpeg', alt: 'Moose European mount', species: 'Moose', type: 'European Mount' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/Screenshot_20250218_141333_Gallery-731x1024.jpg', alt: 'Mountain lion shoulder mount', species: 'Mountain Lion', type: 'Shoulder Mount' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250227_150526-790x1024.jpg', alt: 'Kokanee salmon driftwood display', species: 'Kokanee Salmon', type: 'Driftwood Display' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250116_124355-1024x732.jpg', alt: 'Kokanee salmon on antler display', species: 'Kokanee Salmon', type: 'Antler Mount' },
]

const services: { name: string; img: string; desc: string; pos: string; fit?: 'cover' | 'contain' }[] = [
  { name: 'Shoulder Mounts', img: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231229_152540-1-910x1024.jpg', desc: 'Deer, elk, antelope, bighorn and more.', pos: 'center 20%' },
  { name: 'Life-Size Mounts', img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg', desc: 'Full-body habitat displays, built to tell the whole story.', pos: 'center center' },
  { name: 'Fish & Replicas', img: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg', desc: 'Skin-on and replica mounts. Competition quality.', pos: 'center center' },
  { name: 'European Mounts', img: 'https://cdn.builder.io/api/v1/image/assets%2F256e4933475b4e70b4bdbc906fdb0009%2F2be04a27af4f4ba19bb082f95f8f97a6?format=webp&width=800&height=1200', desc: 'Skull and antler — clean, bold, timeless.', pos: 'center center', fit: 'contain' },
  { name: 'Habitat Displays', img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250104_174211-scaled.jpg', desc: 'Custom driftwood, rock, and natural habitat builds.', pos: 'center center' },
  { name: 'Birds & Small Game', img: 'https://cdn.builder.io/api/v1/image/assets%2F256e4933475b4e70b4bdbc906fdb0009%2Fb4bc977737f24ebfa7b933a4cac19b6c?format=webp&width=800&height=1200', desc: 'Upland game, waterfowl, turkey, and small game mounts.', pos: 'center center' },
]

const whyUs = [
  { title: 'Hunters Who Know the Country', desc: 'Doug and Laura hunt Wyoming and Utah — they understand what that shot means to you.' },
  { title: 'Every Mount Done In-House', desc: 'No outsourcing. No shortcuts. Every piece finished personally, start to finish.' },
  { title: 'Competition Award-Winning Work', desc: 'Multiple Wyoming competition placements across fish, big game, and habitat displays.' },
  { title: 'Honest Timelines', desc: 'We give real turnaround estimates and we stick to them.' },
]

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* ── FEATURED GALLERY — dark ───────────────────────────── */}
      <section className="grain-dark" style={{ backgroundColor: 'var(--color-dark)' }}>
        <div className="max-w-[1280px] mx-auto px-6 pt-32 md:pt-36 pb-10">
          {/* Section heading — always visible, no reveal delay */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '36px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '8px' }}>
                OUR WORK
              </p>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', textTransform: 'uppercase', color: '#fff', lineHeight: 1.05, letterSpacing: '0.02em' }}>
                Crafted to Last<br className="hidden md:block" /> a Lifetime
              </h2>
            </div>
            <Link to="/work" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.14em', color: 'var(--color-gold)', textDecoration: 'none', paddingBottom: '3px', borderBottom: '1px solid rgba(212,146,28,0.45)', whiteSpace: 'nowrap', alignSelf: 'flex-end' }}>
              VIEW ALL WORK →
            </Link>
          </div>

          {/* Unified grid — no gap between rows, pixel-perfect 3fr/2fr split */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '3fr 2fr',
              gridTemplateRows: 'clamp(200px, 28vw, 380px) clamp(200px, 28vw, 380px)',
              gap: '3px',
            }}
            className="hidden md:grid"
          >
            {/* A — large left, spans both rows */}
            <div className="gallery-card gallery-card-dark" style={{ gridRow: '1 / 3', overflow: 'hidden' }}>
              <img src={galleryMain.src} alt={galleryMain.alt} loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%' }} />
              <div className="hover-overlay">
                <span className="species-name">{galleryMain.species}</span>
                <span className="mount-type">{galleryMain.type}</span>
              </div>
            </div>
            {/* B — top right */}
            <div className="gallery-card gallery-card-dark" style={{ overflow: 'hidden' }}>
              <img src={galleryTopR1.src} alt={galleryTopR1.alt} loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="hover-overlay">
                <span className="species-name">{galleryTopR1.species}</span>
                <span className="mount-type" style={{ color: 'var(--color-gold)' }}>{galleryTopR1.type}</span>
              </div>
            </div>
            {/* C — bottom right */}
            <div className="gallery-card gallery-card-dark" style={{ overflow: 'hidden' }}>
              <img src={galleryTopR2.src} alt={galleryTopR2.alt} loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="hover-overlay">
                <span className="species-name">{galleryTopR2.species}</span>
                <span className="mount-type">{galleryTopR2.type}</span>
              </div>
            </div>
          </div>

          {/* Mobile: stack all top images vertically */}
          <div className="grid grid-cols-1 gap-1 md:hidden">
            {[galleryMain, galleryTopR1, galleryTopR2].map((img, i) => (
              <div key={i} className="gallery-card gallery-card-dark" style={{ aspectRatio: '16/9' }}>
                <img src={img.src} alt={img.alt} loading={i === 0 ? 'eager' : 'lazy'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="hover-overlay">
                  <span className="species-name">{img.species}</span>
                  <span className="mount-type">{img.type}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row — 4 equal, gap-[3px] to match top */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '3px', marginTop: '3px' }}>
            {galleryBottom.map((img, i) => (
              <div key={i} className="gallery-card gallery-card-dark" style={{ aspectRatio: '1/1' }}>
                <img src={img.src} alt={img.alt} loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="hover-overlay">
                  <span className="species-name">{img.species}</span>
                  <span className="mount-type">{img.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER — light ─────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 pt-8 md:pt-10 pb-10 md:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Images — large + overlap bottom-left */}
            <div className="order-2 lg:order-1" style={{ position: 'relative', paddingBottom: '80px' }}>
              {/* Large: couple at Flaming Gorge */}
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F256e4933475b4e70b4bdbc906fdb0009%2F665186eae02147e1be19bdf318de9a73?format=webp&width=800&height=1200"
                alt="Doug and Laura Watts at Flaming Gorge"
                className="w-full object-cover"
                style={{ display: 'block', aspectRatio: '4/3', objectPosition: 'center 30%', border: '1px solid var(--color-border)' }}
                loading="lazy"
              />
              {/* Small: shop panorama — overlaps bottom-left */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: '16px',
                width: '68%',
                border: '3px solid var(--color-bg)',
                outline: '1px solid var(--color-border)',
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
                zIndex: 2,
              }}>
                <img
                  src="https://wildcountry307.com/wp-content/uploads/2025/10/Screenshot-2025-10-25-090320-1024x342.png"
                  alt="Wild Country Taxidermy shop"
                  className="w-full object-cover"
                  style={{ display: 'block', aspectRatio: '16/6' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2 lg:pl-4">
              <p className="section-eyebrow">OUR STORY</p>
              <h2 style={{
                fontFamily: 'var(--font-hero)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 700,
                color: 'var(--color-text)',
                lineHeight: 1.08,
                letterSpacing: '-0.01em',
                textTransform: 'none',
                marginTop: '8px',
              }}>
                Hunters First.<br />
                <span style={{ color: 'var(--color-green)', fontStyle: 'italic' }}>Taxidermists</span> Always.
              </h2>
              <div className="mt-6 space-y-4" style={{ maxWidth: '500px' }}>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', lineHeight: 1.75 }}>
                  Doug and Laura Watts built Wild Country Taxidermy because they knew what a hunter actually wants — something that tells the story of that hunt, not just a head on a wall.
                </p>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', lineHeight: 1.75 }}>
                  Both professionally trained. Every piece done in-house. Located near Flaming Gorge in Washam, Wyoming — right in the heart of the country they hunt.
                </p>
              </div>
              <div style={{ marginTop: '32px' }}>
                <Link to="/about" className="btn-dark">Our Story</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW — dark ──────────────────────────── */}
      <section className="grain-dark" style={{ backgroundColor: 'var(--color-dark)' }}>
        <div className="max-w-[1280px] mx-auto px-6 pt-6 md:pt-8 pb-14 md:pb-16">
          <div style={{ marginBottom: '40px' }}>
            <h2 className="section-heading-dark">Expert Craftsmanship</h2>
            <Link to="/services" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.16em', color: 'var(--color-gold)', textDecoration: 'none', display: 'inline-block', marginTop: '10px', paddingBottom: '2px', borderBottom: '1px solid rgba(184,134,11,0.45)' }}>
              ALL SERVICES →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'var(--color-dark)' }}>
            {services.map((svc, i) => (
              <div key={i} className="group relative overflow-hidden cursor-pointer"
                style={{ backgroundColor: 'var(--color-dark-surface)', aspectRatio: '4/3' }}>
                <img src={svc.img} alt={`${svc.name} — Wild Country Taxidermy`} loading="lazy"
                  className="w-full h-full"
                  style={{ opacity: 0.5, transition: 'transform 500ms ease, opacity 400ms ease', objectPosition: svc.pos ?? 'center center', objectFit: svc.fit ?? 'cover' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'; (e.currentTarget as HTMLImageElement).style.opacity = '0.32' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLImageElement).style.opacity = '0.5' }}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(10,9,7,0.72) 0%, rgba(10,9,7,0.12) 52%, transparent 100%)' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-on-dark)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {svc.name}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-on-dark-muted)', marginTop: '5px', lineHeight: 1.5 }}>
                    {svc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS — dark ───────────────────────────────────── */}
      <ReviewsSection />

      {/* ── CONTACT — dark ───────────────────────────────────── */}
      <ContactSection />

      {/* ── WHY CHOOSE US — light ────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 pt-14 md:pt-16 pb-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left image */}
            <div>
              <img
                src="https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg"
                alt="Mountain lion life-size habitat mount — Wild Country Taxidermy"
                className="w-full object-cover"
                style={{ maxHeight: '520px', border: '1px solid var(--color-border)' }}
                loading="lazy"
              />
            </div>

            {/* Right: checklist + CTA */}
            <div>
              <p className="section-eyebrow">WHY WILD COUNTRY</p>
              <h2 className="section-heading mt-2" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.5rem)' }}>
                The Difference You'll See<br />in the Finished Mount
              </h2>

              <ul className="mt-8 space-y-6">
                {whyUs.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0, marginTop: '3px' }}>
                      <path d="M3 9.5L7 13.5L15 5" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', fontSize: '0.88rem', letterSpacing: '0.04em' }}>
                        {item.title}
                      </p>
                      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '3px', lineHeight: 1.65 }}>
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '40px' }}>
                <Link to="/contact" className="btn-dark">Get a Free Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}