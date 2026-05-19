import { Link } from 'react-router'

const footerLinks = [
  { label: 'Welcome',            href: '/' },
  { label: 'Why Wild Country',   href: '/why' },
  { label: 'How to Field Dress', href: '/field-dress' },
  { label: 'Pricing',            href: '/pricing' },
  { label: 'About Us',           href: '/about' },
  { label: 'Gallery',            href: '/gallery' },
  { label: 'Contact Us',         href: '/contact' },
  { label: 'Map',                href: '/map' },
]

export default function FooterSection() {
  return (
    <footer style={{ backgroundColor: 'var(--color-dark)', color: 'var(--color-on-dark)' }}>
      <div style={{ height: '2px', background: 'var(--color-gold)' }} />

      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Col 1: Wordmark */}
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', lineHeight: 1.2, marginBottom: '12px' }}>
              <div style={{ fontSize: '1rem', color: 'var(--color-on-dark)' }}>WILD COUNTRY</div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.22em', color: 'var(--color-gold)' }}>TAXIDERMY</div>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-on-dark-muted)', lineHeight: 1.65, marginBottom: '20px' }}>
              Family-run taxidermy for Utah and Wyoming hunters.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61558667908260" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                style={{ color: 'var(--color-on-dark-muted)', transition: 'color 0.2s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-gold)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-on-dark-muted)')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="https://www.instagram.com/307wildcountry/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                style={{ color: 'var(--color-on-dark-muted)', transition: 'color 0.2s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-gold)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-on-dark-muted)')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>
              Navigate
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <Link key={link.label} to={link.href}
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-on-dark-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-on-dark)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-on-dark-muted)')}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>
              Contact
            </h4>
            <div className="space-y-2" style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--color-on-dark-muted)', lineHeight: 1.7 }}>
              <p>Washam, WY · Manila, UT</p>
              <a href="tel:3073543355" style={{ display: 'block', color: 'var(--color-on-dark-muted)', textDecoration: 'none' }}>307-354-3355</a>
              <a href="mailto:Info@wildcountry307.com" style={{ display: 'block', color: 'var(--color-on-dark-muted)', textDecoration: 'none' }}>Info@wildcountry307.com</a>
              <p>Open 7 days by appointment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pb-8">
        <div style={{ height: '1px', background: 'rgba(212,146,28,0.15)' }} />
        <p className="text-center mt-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-on-dark-muted)', letterSpacing: '0.08em', opacity: 0.6 }}>
          &copy; 2026 Wild Country Taxidermy · Washam, WY
        </p>
      </div>
    </footer>
  )
}