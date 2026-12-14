import { Braces, Lightbulb, Workflow } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

const principles = [
  { icon: Lightbulb, label: 'Start with the problem' },
  { icon: Workflow, label: 'Build with intention' },
  { icon: Braces, label: 'Keep it maintainable' },
];

export default function ApproachSection() {
  const { craftQuote } = RESUME_DATA.aboutBento;

  return (
    <section className="bg-[#FFF9F4] px-4 py-16 sm:px-8 sm:py-24">
      <div className="approach-panel relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] sm:rounded-[3rem] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -left-12 top-10 h-40 w-40 rounded-full border border-white/50 sm:left-12" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full border border-white/45" />

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7D4A34]">
          My approach
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[2.4rem] leading-[1.08] tracking-[-0.025em] text-[#181818] sm:text-[3.6rem]">
          Thoughtful engineering, built around people.
        </h2>
        <blockquote className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.8] text-[#4D403A] sm:text-[18px]">
          “{craftQuote}”
        </blockquote>

        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {principles.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="depth-card inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-3 text-sm font-medium text-[#38302C] shadow-[0_8px_24px_-16px_rgba(70,40,25,0.35)] backdrop-blur"
            >
              <Icon className="h-4 w-4 text-[#F36B21]" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
