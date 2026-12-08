import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function Footer({ onOpenContact }) {
  const { profile } = RESUME_DATA;

  return (
    <footer className="bg-[#161616] text-white pt-20 pb-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Big Serif CTA matching Screenshot #3 bottom peek ("Let's Design!") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-white/10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A9A9A] mb-3">
              AVAILABLE FOR 2026 ROLES &amp; COLLABORATIONS
            </p>
            <h2 className="font-serif text-[3.25rem] sm:text-[5rem] leading-none tracking-[-0.02em]">
              Let&apos;s <span className="text-[#D97736]">Build!</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="w-fit inline-flex items-center gap-2.5 bg-white text-[#181818] hover:bg-[#D97736] hover:text-white font-medium text-sm px-6 py-3.5 rounded-full transition-colors duration-200"
          >
            <Mail className="w-4 h-4" />
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Resume Contact Links & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-sm text-[#A3A3A3]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D97736]" />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D97736]" />
              <span>{profile.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-[#666666]">© {new Date().getFullYear()} {profile.fullName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
