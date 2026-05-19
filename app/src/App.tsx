import { Routes, Route, useLocation } from 'react-router'
import { useEffect } from 'react'
import Navigation from './sections/Navigation'
import FooterSection from './sections/FooterSection'
import HomePage from './pages/HomePage'
import WhyPage from './pages/WhyPage'
import FieldDressPage from './pages/FieldDressPage'
import PricingPage from './pages/PricingPage'
import AboutPage from './pages/AboutPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import MapPage from './pages/MapPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <Navigation />
      <ScrollToTop />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why" element={<WhyPage />} />
          <Route path="/field-dress" element={<FieldDressPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/work" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/services" element={<PricingPage />} />
          <Route path="/process" element={<FieldDressPage />} />
        </Routes>
      </main>
      <FooterSection />
      <a href="tel:3073543355" className="mobile-cta">Call Now · 307-354-3355</a>
    </>
  )
}
