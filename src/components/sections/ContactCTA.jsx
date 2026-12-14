import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function ContactCTA({ onOpenContact, onNavigateAbout }) {
  const { profile } = RESUME_DATA;

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden bg-[#111111] px-4 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full border border-white/[0.08]" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/[0.08]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-12 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
            Open to opportunities and collaborations
          </p>
          <h2 className="mt-5 font-serif text-[3.2rem] leading-[1.02] tracking-[-0.03em] sm:text-[5.5rem]">
            Let&apos;s build
            <br />
            <span className="text-[#F36B21]">something useful</span>
            <br />
            together.
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-7 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
          >
            {profile.email}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#181818] transition duration-300 hover:-translate-y-1 hover:bg-[#F36B21] hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Start a conversation
          </button>
          <button
            type="button"
            onClick={onNavigateAbout}
            aria-label="Continue to about Bhanu"
            className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:-translate-y-1 hover:border-[#F36B21] hover:text-[#F36B21] sm:flex"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
