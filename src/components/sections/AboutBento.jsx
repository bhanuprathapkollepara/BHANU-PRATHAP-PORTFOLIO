import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function AboutBento() {
  const { profile, internships } = RESUME_DATA;

  const hobbies = [
    { name: 'Coding', emoji: '⌨️' },
    { name: 'Learning', emoji: '📘' },
    { name: 'Trekking', emoji: '🥾' },
    { name: 'Fitness', emoji: '💪' },
    { name: 'Designing', emoji: '🎨' },
    { name: 'Traveling', emoji: '🧭' },
    { name: 'Music', emoji: '🎵' },
  ];

  return (
    <section id="about" className="bg-[#FCFBF7] px-2 sm:px-4 py-10 sm:py-14">
      {/* Introduction */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 md:px-12 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8 md:gap-12 items-start">
          <div className="relative">
            <div className="aspect-[4/5] max-w-[220px] mx-auto md:mx-0 rounded-[1.75rem] overflow-hidden border border-black/[0.06] shadow-[0_18px_45px_-25px_rgba(0,0,0,0.28)]">
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="w-full h-full object-cover grayscale-[12%]"
              />
            </div>
            <div className="absolute -bottom-3 -right-2 md:-right-5 rotate-[-4deg] rounded-full border-2 border-white bg-[#E36D1E] px-4 py-2 text-sm font-bold text-white shadow-md">
              {profile.firstName.toUpperCase()}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-[2.5rem] sm:text-[3.25rem] leading-none tracking-[-0.03em] text-[#181818]">
              Hi, I&apos;m <span className="text-[#181818]">{profile.displayName}</span>
            </h2>
            <p className="mt-5 font-sans text-[15px] sm:text-[17px] font-bold leading-[1.55] text-[#252525]">
              A Python full-stack and AI/ML engineer turning complex ideas into useful digital experiences.
            </p>
            <p className="mt-4 max-w-[760px] text-[14.5px] sm:text-[16px] leading-[1.75] text-[#5A5A5A]">
              {profile.heroSummary}
            </p>

            <button
              type="button"
              onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#202020] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#E36D1E] hover:-translate-y-0.5"
            >
              Let&apos;s work together
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <div className="mt-9 grid grid-cols-3 gap-3 sm:max-w-[760px]">
              {[
                ['3+', 'Internships'],
                ['2', 'Featured Projects'],
                ['4+', 'Industries Explored'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[18px] border border-black/[0.04] bg-white px-3 py-5 text-center shadow-[0_8px_25px_-18px_rgba(0,0,0,0.28)]">
                  <div className="font-serif text-[2rem] text-[#E36D1E]">{value}</div>
                  <div className="mt-1 text-[12px] sm:text-[13px] text-[#666666]">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Journey */}
      <div className="max-w-[1120px] mx-auto overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] bg-[#181824] px-5 sm:px-10 py-10 sm:py-14 text-white shadow-[0_24px_55px_-36px_rgba(24,24,36,0.8)]">
        <h2 className="text-center font-serif text-[2.25rem] sm:text-[3.25rem] leading-none">My Journey</h2>

        <div className="relative mx-auto mt-10 max-w-[860px]">
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-white/10 md:block" />

          <div className="space-y-7 md:space-y-10">
            {internships.map((item, index) => {
              const isRight = index % 2 === 0;
              return (
                <div
                  key={`${item.role}-${item.period}`}
                  className="relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-10"
                >
                  <div className={`${isRight ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'} bg-white/[0.025] md:bg-transparent rounded-2xl p-5 md:p-0`}>
                    <p className="font-serif text-[1.35rem] text-white/90">
                      {item.period.includes('2025') ? 'Present' : item.period.includes('2024') ? '2024' : '2025'}
                    </p>
                    <p className="mt-1 font-serif text-[1.2rem] text-white/80">{item.role}</p>
                    <p className="mt-1 text-sm font-bold text-white/90">{item.company}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8D90A5]">{item.period}</p>
                    <p className="mt-3 text-sm leading-[1.65] text-[#A9AAC0]">{item.points[0]}</p>
                  </div>

                  <div className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 translate-y-2 rounded-full border-2 border-[#181824] bg-[#E36D1E] shadow-[0_0_0_5px_rgba(227,109,30,0.12)] md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hobbies */}
      <div className="max-w-[1120px] mx-auto px-2 py-12 sm:py-16">
        <h2 className="text-center font-serif text-[2.25rem] sm:text-[3.25rem] leading-none">My Hobbies</h2>
        <div className="mt-9 overflow-hidden pb-3">
          <div className="animate-marquee flex w-max gap-3 px-2 sm:gap-5">
            {[...hobbies, ...hobbies].map((hobby, index) => (
              <div
                key={`${hobby.name}-${index}`}
                className="group flex w-[118px] sm:w-[145px] flex-col items-center"
              >
                <div className="flex h-[110px] w-[110px] items-center justify-center rounded-[22px] bg-white text-[52px] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.24)] transition-transform duration-300 group-hover:-translate-y-2 sm:h-[130px] sm:w-[130px]">
                  <span className="drop-shadow-[0_8px_8px_rgba(0,0,0,0.12)]">{hobby.emoji}</span>
                </div>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#777777]">
                  {hobby.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
