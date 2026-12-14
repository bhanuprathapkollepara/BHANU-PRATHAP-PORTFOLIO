import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function AboutPortrait() {
  const { profile } = RESUME_DATA;

  return (
    <section id="about" className="bg-[#FFF9F4] px-2 py-12 sm:px-4 sm:py-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="portrait-frame group relative aspect-[1/1.05] overflow-hidden rounded-[2rem] bg-[#D8D5D0] shadow-[0_28px_80px_-40px_rgba(0,0,0,0.38)] sm:aspect-[1.85/1] sm:rounded-[2.75rem]">
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            className="h-full w-full object-cover object-[center_38%] grayscale transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

          <span className="absolute right-5 top-5 rounded-full border-2 border-white bg-[#F36B21] px-6 py-3 text-sm font-bold tracking-[0.08em] text-white shadow-xl sm:right-12 sm:top-12 sm:px-8 sm:py-4 sm:text-lg">
            {profile.firstName.toUpperCase()}
          </span>
          <span className="absolute bottom-6 left-5 max-w-[80%] rounded-full border-2 border-white bg-[#111111] px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-white shadow-xl sm:bottom-12 sm:left-12 sm:px-7 sm:py-4 sm:text-sm">
            {profile.role.toUpperCase()}
          </span>

          <ArrowDownLeft
            aria-hidden="true"
            className="absolute right-[25%] top-[27%] h-10 w-10 rotate-[-30deg] text-white drop-shadow-lg sm:h-14 sm:w-14"
          />
          <ArrowUpRight
            aria-hidden="true"
            className="absolute bottom-[29%] left-[28%] h-8 w-8 rotate-[-20deg] text-white drop-shadow-lg sm:h-12 sm:w-12"
          />
        </div>

        <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-10 sm:px-8 sm:pt-14 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5D46]">
              A little about me
            </p>
            <h2 className="mt-3 font-serif text-[2.75rem] leading-none tracking-[-0.035em] text-[#181818] sm:text-[4.5rem]">
              Hi, I&apos;m {profile.displayName}.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-[#5A5551] sm:text-[17px]">
              {profile.heroSummary}
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#181818] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#F36B21]"
          >
            Say hello
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
