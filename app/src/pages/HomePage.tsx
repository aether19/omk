import { useEffect } from 'react'
import { Link } from 'react-router'
import { useScrollReveal } from '../hooks/useScrollReveal'
import HeroSection from '../sections/HeroSection'
import TrustStripSection from '../sections/TrustStripSection'
import ReviewsSection from '../sections/ReviewsSection'
import ContactSection from '../sections/ContactSection'
import FieldDressingSection from '../sections/FieldDressingSection'

const featuredGallery = [
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg', alt: 'Mountain lion life-size habitat mount', species: 'Mountain Lion', type: 'Life-Size Habitat', large: true },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg', alt: 'Award-winning fish habitat display', species: 'Fish Habitat', type: 'Award — 1st Place' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231229_152540-1-910x1024.jpg', alt: 'Elk shoulder mount', species: 'Elk', type: 'Shoulder Mount' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250303_135936-1-1024x473.jpg', alt: 'Bighorn sheep European mount', species: 'Bighorn', type: 'European Mount' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/Screenshot_20250218_141333_Gallery-731x1024.jpg', alt: 'Mountain lion shoulder mount', species: 'Mountain Lion', type: 'Shoulder Mount' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000710_Gallery-1024x675.jpg', alt: 'Fish habitat display', species: 'Fish', type: 'Habitat Display' },
  { src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250227_150526-790x1024.jpg', alt: 'Kokanee salmon driftwood display', species: 'Kokanee Salmon', type: 'Driftwood Display' },
]

const services = [
  { name: 'Shoulder Mounts', img: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231229_152540-1-910x1024.jpg', desc: 'Deer, elk, antelope, bighorn and more.' },
  { name: 'Life-Size Mounts', img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg', desc: 'Full-body habitat displays, built to tell the story.' },
  { name: 'Fish & Replicas', img: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg', desc: 'Skin-on and replica mounts. Competition quality.' },
  { name: 'European Mounts', img: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250303_135936-1024x828.jpg', desc: 'Skull and antler — clean, bold, timeless.' },
  { name: 'Habitat Displays', img: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000710_Gallery-1024x675.jpg', desc: 'Custom driftwood, rock, and natural habitat builds.' },
  { name: 'Birds', img: 'https://wildcountry307.com/wp-content/uploads/2023/02/118196281_10223000827038280_6612351799532831131_n-300x225.jpg', desc: 'Upland game, waterfowl, and turkey mounts.' },
]

const whyUs = [
  { title: 'Hunters Who Know the Country', desc: 'Doug and Laura hunt Wyoming and Utah — they understand what that shot means.' },
  { title: 'Every Mount Done In-House', desc: 'No outsourcing. No shortcuts. Every piece finished personally.' },
  { title: 'Competition Award-Winning Work', desc: 'Multiple Wyoming competition placements across fish, big game, and habitat.' },
  { title: 'Honest Timelines', desc: 'We give real turnaround estimates and stick to them.' },
]

export default function HomePage() {
  useScrollReveal(0.12)
  return (
    <>
      <HeroSection />
      <TrustStripSection />

      {/* ── FEATURED GALLERY — dark ─────────────────────────────── */}
      <section data-scroll-reveal style={{ backgroundColor: 'var(--color-dark)' }}>
        <div className="max-w-[1280px] mx-auto px-6 pt-20 md:pt-24 pb-4">
          <div className="flex items-end justify-between mb-10" data-reveal>
            <div>
              <p className="section-eyebrow-dark">OUR WORK</p>
              <h2 className="section-heading-dark mt-1">Crafted to Last a Lifetime</h2>
            </div>
            <Link to="/work" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', color: 'var(--color-gold)', textDecoration: 'none', whiteSpace: 'nowrap', paddingBottom: '4px', borderBottom: '1px solid var(--color-gold)' }}>
              VIEW ALL →
            </Link>
          </div>

          {/* Top grid: large left + 2 stacked right */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-1 mb-1">
            <div className="gallery-card gallery-card-dark md:col-span-3 md:row-span-2" style={{ aspectRatio: '4/3' }} data-reveal>
              <img src={featuredGallery[0].src} alt={featuredGallery[0].alt} loading="eager" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="hover-overlay">
                <span className="species-name">{featuredGallery[0].species}</span>
                <span className="mount-type">{featuredGallery[0].type}</span>
              </div>
            </div>
            <div className="gallery-card gallery-card-dark md:col-span-2" style={{ aspectRatio: '16/9' }} data-reveal>
              <img src={featuredGallery[1].src} alt={featuredGallery[1].alt} loading="eager" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="hover-overlay">
                <span className="species-name">{featuredGallery[1].species}</span>
                <span className="mount-type award-inline" style={{ color: 'var(--color-gold)' }}>{featuredGallery[1].type}</span>
              </div>
            </div>
            <div className="gallery-card gallery-card-dark md:col-span-2" style={{ aspectRatio: '16/9' }} data-reveal>
              <img src={featuredGallery[2].src} alt={featuredGallery[2].alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="hover-overlay">
                <span className="species-name">{featuredGallery[2].species}</span>
                <span className="mount-type">{featuredGallery[2].type}</span>
              </div>
            </div>
          </div>

          {/* Bottom row: 4 equal */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            {featuredGallery.slice(3).map((img, i) => (
              <div key={i} className="gallery-card gallery-card-dark" style={{ aspectRatio: '1/1' }} data-reveal>
                <img src={img.src} alt={img.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="hover-overlay">
                  <span className="species-name">{img.species}</span>
                  <span className="mount-type">{img.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 py-12" aria-hidden="true">
          <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.3 }} />
          <span style={{ width: '5px', height: '5px', background: 'var(--color-gold)', transform: 'rotate(45deg)', opacity: 0.5 }} />
          <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.3 }} />
        </div>
      </section>

      {/* ── ABOUT TEASER — light ────────────────────────────────── */}
      <section data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div data-reveal className="relative order-2 lg:order-1">
              <div style={{ border: '2px solid var(--color-border)', padding: '4px' }}>
                <img src="https://wildcountry307.com/wp-content/uploads/2025/10/Screenshot-2025-10-25-090320-1024x342.png"
                  alt="Wild Country Taxidermy shop" className="w-full object-cover" style={{ aspectRatio: '16/6' }} loading="lazy" />
                <div className="hidden md:block absolute" style={{ bottom: '-18px', left: '-18px', width: '130px', border: '1px solid var(--color-gold)', background: 'var(--color-bg)', padding: '3px', boxShadow: '0 8px 32px rgba(12,11,9,0.18)' }}>
                  <img src="https://wildcountry307.com/wp-content/uploads/2023/02/118196281_10223000827038280_6612351799532831131_n-300x225.jpg"
                    alt="Doug and Laura Watts" className="w-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" />
                </div>
              </div>
            </div>
            {/* Text */}
            <div className="order-1 lg:order-2">
              <p data-reveal className="section-eyebrow">OUR STORY</p>
              <h2 data-reveal className="section-heading mt-2">Hunters First.<br />Taxidermists Always.</h2>
              <div className="mt-6 space-y-4" style={{ maxWidth: '500px' }}>
                <p data-reveal style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', lineHeight: 1.7 }}>
                  Doug and Laura Watts built Wild Country Taxidermy because they knew what a hunter actually wants — something that tells the story of that hunt, not just a head on a wall.
                </p>
                <p data-reveal style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                  Both professionally trained. Every piece done in-house. Located near Flaming Gorge in Washam, Wyoming — right in the heart of the country they hunt.
                </p>
              </div>
              <div data-reveal className="mt-8">
                <Link to="/about" className="btn-copper">Our Story</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="section-divider" aria-hidden="true">
          <span className="line" /><span className="diamond" /><span className="line" />
        </div>
      </section>

      {/* ── SERVICES PREVIEW — dark ─────────────────────────────── */}
      <section data-scroll-reveal style={{ backgroundColor: 'var(--color-dark)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
          <div className="flex items-end justify-between mb-10" data-reveal>
            <div>
              <p className="section-eyebrow-dark">WHAT WE DO</p>
              <h2 className="section-heading-dark mt-1">Expert Craftsmanship</h2>
            </div>
            <Link to="/services" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', color: 'var(--color-gold)', textDecoration: 'none', whiteSpace: 'nowrap', paddingBottom: '4px', borderBottom: '1px solid var(--color-gold)' }}>
              ALL SERVICES →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'var(--color-dark-border)' }}>
            {services.map((svc, i) => (
              <div key={i} data-reveal className="group relative overflow-hidden cursor-pointer"
                style={{ backgroundColor: 'var(--color-dark-surface)', aspectRatio: '4/3' }}>
                <img src={svc.img} alt={svc.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ opacity: 0.55, transition: 'transform 400ms ease, opacity 400ms ease' }}
                  onMouseEnter={e => { (e.currentTarget.style.opacity = '0.35') }}
                  onMouseLeave={e => { (e.currentTarget.style.opacity = '0.55') }}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6" style={{ background: 'linear-gradient(to top, rgba(12,11,9,0.92) 0%, rgba(12,11,9,0.2) 60%, transparent 100%)' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-on-dark)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{svc.name}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-on-dark-muted)', marginTop: '4px', lineHeight: 1.5 }}>{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 py-12" aria-hidden="true">
          <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.3 }} />
          <span style={{ width: '5px', height: '5px', background: 'var(--color-gold)', transform: 'rotate(45deg)', opacity: 0.5 }} />
          <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.3 }} />
        </div>
      </section>

      {/* ── REVIEWS — light ─────────────────────────────────────── */}
      <ReviewsSection />

      {/* ── CONTACT CTA — dark ──────────────────────────────────── */}
      <ContactSection />

      {/* ── WHY CHOOSE US — light ───────────────────────────────── */}
      <section data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
            {/* Left: image */}
            <div data-reveal className="relative">
              <img src="https://wildcountry307.com/wp-content/uploads/2023/03/Slide-4.png"
                alt="Doug and Laura in the field" className="w-full h-full object-cover"
                style={{ minHeight: '400px', maxHeight: '540px' }} loading="lazy" />
            </div>

            {/* Vertical divider */}
            <div className="hidden lg:block absolute" style={{ left: '50%', top: '10%', bottom: '10%', width: '1px', background: 'var(--color-border)', transform: 'translateX(-50%)' }} />

            {/* Right: bullets + CTA */}
            <div data-reveal className="flex flex-col justify-center lg:pl-14 pt-10 lg:pt-0">
              <p className="section-eyebrow">WHY WILD COUNTRY</p>
              <h2 className="section-heading mt-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>The Difference You'll See in the Finished Mount</h2>
              <ul className="mt-8 space-y-5">
                {whyUs.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-heading)', fontSize: '1.1rem', lineHeight: 1, marginTop: '3px', flexShrink: 0 }}>✓</span>
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.03em' }}>{item.title}</p>
                      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '2px', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link to="/contact" className="btn-gold">Get a Free Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FIELD DRESSING CTA ──────────────────────────────────── */}
      <FieldDressingSection />
    </>
  )
}