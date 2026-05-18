import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-250"
        style={{
          backgroundColor: 'var(--color-green-dark)',
          borderBottom: scrolled ? '1px solid rgba(184,134,42,0.25)' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 20px rgba(26,18,8,0.18)' : 'none',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[60px]">
          {/* Wordmark */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="text-[var(--color-nav-text)] no-underline"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            WILD COUNTRY TAXIDERMY
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="text-[var(--color-nav-text)] no-underline transition-opacity duration-200 hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  letterSpacing: '0.04em',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <span
              className="text-[var(--color-nav-text)]"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                opacity: 0.7,
              }}
            >
              307-354-3355
            </span>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="text-[var(--color-nav-text)] no-underline px-5 py-2 transition-opacity duration-200 hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-green)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.8rem',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Get a Quote
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden text-[var(--color-nav-text)] p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--color-green-dark)' }}
        >
          <button
            className="absolute top-4 right-4 text-[var(--color-nav-text)] p-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="text-[var(--color-nav-text)] no-underline"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="tel:3073543355"
            className="mt-12 text-[var(--color-nav-text)] no-underline"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.2rem',
              letterSpacing: '0.08em',
            }}
          >
            307-354-3355
          </a>
        </div>
      )}
    </>
  );
}
