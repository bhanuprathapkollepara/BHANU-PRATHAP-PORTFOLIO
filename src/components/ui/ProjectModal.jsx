import { X, CheckCircle2 } from 'lucide-react';
import ProjectMockup from './ProjectMockup';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FCFBF7] rounded-[28px] p-6 sm:p-8 shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#181818] hover:bg-[#181818] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap gap-2 pr-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-3 py-1 rounded-full bg-[#EFECE4] text-[#444444]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          id="project-modal-title"
          className="mt-4 font-serif text-2xl sm:text-3xl text-[#181818] leading-tight"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#525252]">
          {project.description}
        </p>

        <div className="mt-5">
          <ProjectMockup type={project.mockupType} />
        </div>

        <div className="mt-6">
          <h4 className="text-xs uppercase tracking-widest font-semibold text-[#777777]">
            Key Implementation Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#333333] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#D97736] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-black/10">
          <h4 className="text-xs uppercase tracking-widest font-semibold text-[#777777] mb-2.5">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#181818]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
