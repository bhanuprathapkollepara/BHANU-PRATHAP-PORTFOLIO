import { Mail } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { cn } from '../../utils/cn';

export default function FloatingNav({ activePage, onNavigate, onOpenContact }) {
  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max">
      <nav
        aria-label="Primary Navigation"
        className="nav-pill flex items-center gap-5 sm:gap-7 bg-white/95 backdrop-blur-md border border-black/5 rounded-full pl-2 pr-2 py-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.14)]"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="relative w-9 h-9 rounded-full overflow-visible shrink-0 focus:outline-none group"
          title={RESUME_DATA.profile.fullName}
          aria-label="Go to home page"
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
            onClick={() => onNavigate('home')}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={cn(
              'transition-colors duration-200',
              activePage === 'home'
                ? 'text-[#C86D3B]'
                : 'text-[#181818] hover:text-[#C86D3B]'
            )}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={cn(
              'transition-colors duration-200',
              activePage === 'about'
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
