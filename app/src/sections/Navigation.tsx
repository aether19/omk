import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'

const navLinks = [
  { label: 'Welcome',            href: '/' },
  { label: 'Why Wild Country',   href: '/why' },
  { label: 'How to Field Dress', href: '/field-dress' },
  { label: 'Pricing',            href: '/pricing' },
  { label: 'About Us',           href: '/about' },
  { label: 'Gallery',            href: '/gallery' },
  { label: 'Contact Us',         href: '/contact' },
  { label: 'Map',                href: '/map' },
]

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

  const Logo = () => (
    <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.15, flexShrink: 0 }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-on-dark)' }}>
        WILD COUNTRY
      </span>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-gold)', marginTop: '1px', textAlign: 'center', width: '100%' }}>
        TAXIDERMY
      </span>
    </Link>
  )

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(10,9,7,0.97)' : 'rgba(10,9,7,0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: scrolled ? '1px solid rgba(212,146,28,0.16)' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 40px rgba(10,9,7,0.7)' : 'none',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between h-[64px] gap-4">
          <Logo />

          {/* Desktop nav — all 8 links, smaller font to fit */}
          <div className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.href} end={link.href === '/'}
                style={({ isActive }) => ({
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.02em',
                  textDecoration: 'none',
                  color: isActive ? 'var(--color-gold)' : 'rgba(237,232,220,0.78)',
                  borderBottom: isActive ? '1px solid var(--color-gold)' : '1px solid transparent',
                  paddingBottom: '2px',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Tablet nav — fewer links + hamburger */}
          <div className="hidden lg:flex xl:hidden items-center gap-4">
            {navLinks.slice(0, 5).map((link) => (
              <NavLink key={link.label} to={link.href} end={link.href === '/'}
                style={({ isActive }) => ({
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.02em',
                  textDecoration: 'none',
                  color: isActive ? 'var(--color-gold)' : 'rgba(237,232,220,0.78)',
                  borderBottom: isActive ? '1px solid var(--color-gold)' : '1px solid transparent',
                  paddingBottom: '2px',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/contact"
              className="hidden lg:inline-block"
              style={{ backgroundColor: 'var(--color-gold)', color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', padding: '9px 20px', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'opacity 0.2s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = '0.82')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = '1')}
            >
              Get a Quote
            </Link>
            <button className="lg:hidden p-2" style={{ color: 'var(--color-on-dark)', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            {/* Tablet hamburger for remaining links */}
            <button className="hidden lg:block xl:hidden p-2" style={{ color: 'var(--color-on-dark)', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setMobileOpen(true)} aria-label="More links">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile / tablet full-screen overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--color-dark)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(to right, var(--color-gold), transparent 70%)' }} />

          <button className="absolute top-5 right-5 p-2"
            style={{ color: 'var(--color-on-dark)', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setMobileOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-on-dark)' }}>WILD COUNTRY</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-gold)', marginTop: '2px' }}>TAXIDERMY</div>
          </div>

          <div className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.href} end={link.href === '/'}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700,
                  letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none',
                  color: isActive ? 'var(--color-gold)' : 'var(--color-on-dark)',
                  transition: 'color 0.2s',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <button onClick={() => { setMobileOpen(false); navigate('/contact') }}
            className="btn-gold" style={{ marginTop: '36px', fontSize: '0.85rem' }}>
            Get a Quote
          </button>
        </div>
      )}
    </>
  )
}