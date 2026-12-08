import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { cn } from '../../utils/cn';

export default function FloatingNav({ onOpenContact }) {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        if (rect.top <= 240) {
          setActiveSection('about');
          return;
        }
      }
      setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center gap-5 sm:gap-7 bg-white/95 backdrop-blur-md border border-black/5 rounded-full pl-2 pr-2 py-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.14)]"
      >
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="relative w-9 h-9 rounded-full overflow-visible shrink-0 focus:outline-none group"
          title={RESUME_DATA.profile.fullName}
        >
          <img
            src={RESUME_DATA.profile.avatarUrl}
            alt={RESUME_DATA.profile.fullName}
            className="w-9 h-9 rounded-full object-cover border border-black/10 transition-transform duration-200 group-hover:scale-105"
          />
          <span
            aria-label="Available for opportunities"
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#22C55E] ring-2 ring-white"
          />
        </button>

        <div className="flex items-center gap-5 sm:gap-6 text-[15px] font-medium">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className={cn(
              'transition-colors duration-200',
              activeSection === 'home'
                ? 'text-[#C86D3B]'
                : 'text-[#181818] hover:text-[#C86D3B]'
            )}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className={cn(
              'transition-colors duration-200',
              activeSection === 'about'
                ? 'text-[#C86D3B]'
                : 'text-[#181818] hover:text-[#C86D3B]'
            )}
          >
            About
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="flex items-center gap-2 bg-[#222222] hover:bg-[#111111] text-white text-[14px] font-medium px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98]"
        >
          <Mail className="w-4 h-4 stroke-[1.75]" />
          <span>Let&apos;s talk</span>
        </button>
      </nav>
    </header>
  );
}
