import { useState } from 'react';
import FloatingNav from './components/layout/FloatingNav';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import SkillsMarquee from './components/sections/SkillsMarquee';
import ServicesCarousel from './components/sections/ServicesCarousel';
import SelectedWork from './components/sections/SelectedWork';
import ExpertiseSection from './components/sections/ExpertiseSection';
import AboutBento from './components/sections/AboutBento';
import CredentialsSection from './components/sections/CredentialsSection';
import FaqSection from './components/sections/FaqSection';
import ContactModal from './components/ui/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FCFBF7] text-[#181818]">
      <FloatingNav onOpenContact={() => setContactOpen(true)} />

      <main>
        <HeroSection />
        <SkillsMarquee />
        <ServicesCarousel />
        <SelectedWork />
        <ExpertiseSection />
        <AboutBento />
        <CredentialsSection />
        <FaqSection />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
