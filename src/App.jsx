import { useEffect, useState } from 'react';
import FloatingNav from './components/layout/FloatingNav';
import Footer from './components/layout/Footer';
import ContactCTA from './components/sections/ContactCTA';
import AboutPortrait from './components/sections/AboutPortrait';
import ApproachSection from './components/sections/ApproachSection';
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
  const [activePage, setActivePage] = useState(() =>
    new URLSearchParams(window.location.search).get('page') === 'about' ? 'about' : 'home'
  );

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sections = document.querySelectorAll('main > section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    sections.forEach((section) => {
      section.classList.add('scroll-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [activePage]);

  useEffect(() => {
    const syncPageFromHistory = () => {
      setActivePage(
        new URLSearchParams(window.location.search).get('page') === 'about' ? 'about' : 'home'
      );
    };

    window.addEventListener('popstate', syncPageFromHistory);
    return () => window.removeEventListener('popstate', syncPageFromHistory);
  }, []);

  const navigateToPage = (page) => {
    const url = new URL(window.location.href);
    if (page === 'about') {
      url.searchParams.set('page', 'about');
    } else {
      url.searchParams.delete('page');
    }

    window.history.pushState({ page }, '', url);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FCFBF7] text-[#181818]">
      <FloatingNav
        activePage={activePage}
        onNavigate={navigateToPage}
        onOpenContact={() => setContactOpen(true)}
      />

      <main key={activePage}>
        {activePage === 'home' ? (
          <>
            <HeroSection />
            <SkillsMarquee />
            <ServicesCarousel />
            <SelectedWork />
            <ExpertiseSection />
            <CredentialsSection />
            <ApproachSection />
            <FaqSection />
            <ContactCTA
              onOpenContact={() => setContactOpen(true)}
              onNavigateAbout={() => navigateToPage('about')}
            />
          </>
        ) : (
          <>
            <AboutPortrait />
            <AboutBento />
          </>
        )}
      </main>

      {activePage === 'home' && <Footer />}

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
