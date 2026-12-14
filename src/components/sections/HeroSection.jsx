import { RESUME_DATA } from '../../data/resumeData';
import DoodleCanvas from './DoodleCanvas';

export default function HeroSection() {
  const { profile } = RESUME_DATA;

  return (
    <section id="home" className="px-2 sm:px-4 pt-2 sm:pt-3">
      <div className="pastel-mesh-bg rounded-[2rem] md:rounded-[2.75rem] pt-28 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-8 border border-black/[0.04] overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          {/* Serif Display Headline with tilted lavender badge */}
          <h1 className="font-serif text-[2.75rem] sm:text-[4rem] md:text-[4.65rem] leading-[1.08] tracking-[-0.02em] text-[#181818]">
            <span className="inline-flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              <span>I</span>
              <span className="hero-highlight inline-block bg-[#F36B21] border-[2.5px] border-[#181818] px-4 sm:px-5 py-0.5 rounded-[10px] -rotate-2 shadow-[0_2px_0_#181818] leading-none">
                {profile.heroBadgeWord}
              </span>
            </span>
            <span className="block mt-1.5 sm:mt-2">{profile.heroHeadlineSuffix}</span>
          </h1>

          {/* Concise Resume Summary */}
          <p className="mt-6 max-w-xl mx-auto text-[14.5px] sm:text-[16px] leading-[1.65] text-[#525252] font-normal">
            {profile.heroSummary}
          </p>

          {/* Giant Bold Name + Handwritten Doodle Annotation */}
          <div className="mt-10 sm:mt-12 relative inline-flex items-end justify-center">
            <h2 className="font-display font-extrabold text-[2.8rem] sm:text-[4.5rem] md:text-[5.5rem] leading-none tracking-[-0.035em] text-[#111111]">
              I&apos;m {profile.displayName}
            </h2>

            <div className="hidden sm:flex flex-col items-start ml-3 -mb-5 select-none pointer-events-none">
              <span className="font-hand text-[22px] text-[#181818] -rotate-6 whitespace-nowrap">
                Doodle here
              </span>
              <svg
                width="42"
                height="42"
                viewBox="0 0 46 46"
                fill="none"
                className="ml-4 -mt-1 text-[#181818]"
                aria-hidden="true"
              >
                <path
                  d="M14 4C26 10 30 24 18 39"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M14 31L17.5 40L26.5 36.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="sm:hidden mt-2 font-hand text-xl text-[#181818]">
            Doodle below ↓
          </div>
        </div>

        {/* Interactive Dot-Grid Doodle Canvas */}
        <div className="mt-6 sm:mt-8">
          <DoodleCanvas />
        </div>
      </div>
    </section>
  );
}
