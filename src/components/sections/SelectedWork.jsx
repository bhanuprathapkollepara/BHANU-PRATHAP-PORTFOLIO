import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import ProjectMockup from '../ui/ProjectMockup';
import ProjectModal from '../ui/ProjectModal';

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FCFBF7]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <p className="font-serif text-[18px] text-[#525252]">Portfolio</p>
          <h2 className="mt-1.5 font-serif text-[2.75rem] sm:text-[3.75rem] leading-[1.06] tracking-[-0.02em] text-[#181818]">
            Selected Work
          </h2>
        </div>

        <div className="mt-12 sm:mt-16 space-y-8 sm:space-y-10">
          {RESUME_DATA.projects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="depth-card group cursor-pointer bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 shadow-[0_14px_45px_-16px_rgba(0,0,0,0.08)] border border-black/[0.04] hover:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.12)] transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-[1.75rem] sm:text-[2rem] leading-[1.15] text-[#181818] group-hover:text-[#C86D3B] transition-colors">
                        {project.shortHeading}
                      </h3>
                      <span className="w-8 h-8 rounded-full bg-[#F5F2EB] flex items-center justify-center shrink-0 text-[#181818] group-hover:bg-[#181818] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-4 text-[14.5px] leading-[1.65] text-[#555555]">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Tag Pills */}
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full bg-[#F5F2EB] text-[13px] font-medium text-[#333333]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Mockup Preview + Ticker Ribbon matching Screenshot #1 */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div className="transition-transform duration-300 group-hover:scale-[1.015]">
                    <ProjectMockup type={project.mockupType} />
                  </div>

                  {/* Scrolling Ribbon */}
                  <div className="overflow-hidden rounded-lg bg-[#6B6B6B] py-2 text-white">
                    <div className="animate-ticker flex items-center gap-6 text-[11px] tracking-[0.22em] font-semibold uppercase whitespace-nowrap">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <span key={idx} className="inline-flex items-center gap-6">
                          <span>{project.tickerText}</span>
                          <span aria-hidden="true">❖</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
