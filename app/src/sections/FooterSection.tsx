const quickLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function FooterSection() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ backgroundColor: 'var(--color-green-dark)', color: 'var(--color-nav-text)' }}>
      {/* Gold top rule - contained */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div style={{ height: '2px', background: 'var(--color-gold)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1: Wordmark */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              WILD COUNTRY TAXIDERMY
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                opacity: 0.8,
                lineHeight: 1.6,
                marginBottom: '16px',
              }}
            >
              Family-run taxidermy for Utah and Wyoming.
            </p>
            <div className="flex gap-4">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61558667908260"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-opacity duration-200 hover:opacity-70"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/307wildcountry/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-opacity duration-200 hover:opacity-70"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className="no-underline transition-opacity duration-200 hover:opacity-70"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'var(--color-nav-text)',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Address */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Location
            </h4>
            <div
              className="space-y-2"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                opacity: 0.9,
                lineHeight: 1.7,
              }}
            >
              <p>Washam, WY</p>
              <p>307-354-3355</p>
              <p>Info@wildcountry307.com</p>
              <p>Open 7 days by appointment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1200px] mx-auto px-6 pb-8">
        <div style={{ height: '1px', background: 'rgba(184,134,42,0.2)' }} />
        <p
          className="text-center mt-4"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--color-text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          &copy; 2026 Wild Country Taxidermy &middot; Washam, WY &middot; Privacy Policy
        </p>
      </div>
    </footer>
  );
}
