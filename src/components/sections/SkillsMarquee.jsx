import { RESUME_DATA } from '../../data/resumeData';

export default function SkillsMarquee() {
  const pills = [...RESUME_DATA.marqueeSkills, ...RESUME_DATA.marqueeSkills];

  return (
    <section aria-label="Core capabilities" className="py-10 sm:py-14 overflow-hidden bg-[#FCFBF7]">
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-5 px-2">
          {pills.map((skill, idx) => (
            <div
              key={`${skill}-${idx}`}
              className="depth-card flex items-center gap-3 bg-white rounded-full px-6 py-3 pill-glow shrink-0"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#F36B21] shrink-0" />
              <span className="font-serif text-[20px] sm:text-[23px] text-[#181818] tracking-[-0.01em] whitespace-nowrap">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
