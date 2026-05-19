import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navLinks = [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Process', href: '/process' },
    { label: 'Pricing', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  const handleMobileNav = (href: string) => {
    setMobileOpen(false)
    navigate(href)
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: 'var(--color-dark)',
          borderBottom: scrolled ? '1px solid rgba(212,146,28,0.2)' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 24px rgba(12,11,9,0.5)' : 'none',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-[64px]">
          {/* Wordmark */}
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.88rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--color-on-dark)',
              textDecoration: 'none',
            }}
          >
            WILD COUNTRY TAXIDERMY
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.href}
                style={({ isActive }) => ({
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  letterSpacing: '0.03em',
                  textDecoration: 'none',
                  color: isActive ? 'var(--color-gold)' : 'var(--color-on-dark)',
                  opacity: isActive ? 1 : 0.85,
                  borderBottom: isActive ? '1px solid var(--color-gold)' : '1px solid transparent',
                  paddingBottom: '2px',
                  transition: 'all 0.2s',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:3073543355"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--color-on-dark)',
                opacity: 0.6,
                textDecoration: 'none',
                letterSpacing: '0.08em',
              }}
            >
              307-354-3355
            </a>
            <Link
              to="/contact"
              style={{
                backgroundColor: 'var(--color-gold)',
                color: '#fff',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.78rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '9px 22px',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Get a Quote
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2"
            style={{ color: 'var(--color-on-dark)' }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
          style={{ backgroundColor: 'var(--color-dark)' }}
        >
          <button
            className="absolute top-5 right-5 p-2"
            style={{ color: 'var(--color-on-dark)' }}
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Gold top rule */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'var(--color-gold)' }} />

          <div className="flex flex-col items-center gap-9">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleMobileNav(link.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--color-on-dark)',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-on-dark)')}
              >
                {link.label}
              </button>
            ))}
          </div>

          <a
            href="tel:3073543355"
            className="mt-14"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              letterSpacing: '0.1em',
              color: 'var(--color-on-dark)',
              opacity: 0.55,
              textDecoration: 'none',
            }}
          >
            307-354-3355
          </a>
        </div>
      )}
    </>
  )
}
