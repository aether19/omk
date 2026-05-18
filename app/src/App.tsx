import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import TrustStripSection from './sections/TrustStripSection';
import GallerySection from './sections/GallerySection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProcessSection from './sections/ProcessSection';
import FieldDressingSection from './sections/FieldDressingSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';
import EndStateSection from './sections/EndStateSection';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal(0.12);

  return (
    <>
      <Navigation />

      <main id="main">
        <HeroSection />
        <TrustStripSection />
        <GallerySection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <FieldDressingSection />
        <ContactSection />
        <FooterSection />
        <EndStateSection />
      </main>

      {/* Mobile floating CTA */}
      <a href="tel:3073543355" className="mobile-cta">
        Call Now &middot; 307-354-3355
      </a>
    </>
  );
}
