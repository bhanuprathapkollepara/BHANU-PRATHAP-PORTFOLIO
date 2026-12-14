import { Server, BrainCircuit, Code2 } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { cn } from '../../utils/cn';

function BadgeSymbol({ glyph }) {
  switch (glyph) {
    case 'py':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <circle cx="16" cy="16" r="9" fill="#1F6F54" />
          <path d="M16 7v18M7 16h18" stroke="#D1FAE5" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'dj':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path d="M10 10h6v12a6 6 0 01-6-6v-6z" fill="#6D4AFF" />
          <circle cx="20" cy="14" r="4" fill="#6D4AFF" />
        </svg>
      );
    case 'fa':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path d="M9 11h14l-4 5H9v-5z" fill="#D64C4C" />
          <path d="M13 16h10l-4 5h-6v-5z" fill="#E87D7D" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <circle cx="16" cy="16" r="8" stroke="#A63D3D" strokeWidth="3" />
          <circle cx="16" cy="20" r="3" fill="#A63D3D" />
        </svg>
      );
    case 'cv':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path d="M9 9h14l-7 7-7-7zM9 23h14l-7-7-7 7z" fill="#2A8C7D" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <ellipse cx="16" cy="16" rx="9" ry="5" fill="#1E5D8E" />
        </svg>
      );
  }
}

export default function ExpertiseSection() {
  const CardIcons = {
    server: Server,
    brain: BrainCircuit,
    code: Code2,
  };

  return (
    <section className="bg-[#181818] text-white py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Row: Heading Left + Pastel Tool Circles Right (matching Screenshot #2) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-md">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E9E9E] font-semibold">
              EXPERTISE
            </p>
            <h2 className="mt-3 font-serif text-[2.5rem] sm:text-[3.25rem] leading-[1.08] tracking-[-0.02em] text-white">
              I&apos;m highly skilled in
              <br />
              the tools that matter.
            </h2>
          </div>

          {/* Row of Pastel Circular Tool Badges */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            {RESUME_DATA.toolBadges.map((tool, index) => (
              <div key={tool.name} className="group flex flex-col items-center gap-2">
                <div className="tool-float" style={{ animationDelay: `${index * 0.18}s` }}>
                  <div
                    title={tool.name}
                    className={cn(
                      'tool-badge w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3',
                      tool.gradient
                    )}
                  >
                    <BadgeSymbol glyph={tool.glyph} />
                  </div>
                </div>
                <span className="text-[11px] text-[#9E9E9E] group-hover:text-white transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 3 Dark Elevated Cards */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {RESUME_DATA.expertiseHighlights.map((item, index) => {
            const Icon = CardIcons[item.iconType] || Code2;
            return (
              <article
                key={item.title}
                className="tool-card bg-[#242424] border border-white/[0.06] rounded-[20px] p-7 hover:border-white/[0.15] transition-colors"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: item.bgTint }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                </div>
                <h3 className="mt-5 font-serif text-[1.45rem] text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#9A9A9A]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
