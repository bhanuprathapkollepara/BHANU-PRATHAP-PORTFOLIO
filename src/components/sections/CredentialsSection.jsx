import { useState } from 'react';
import { Award, Briefcase, Cloud, Database, Cpu, ShieldCheck } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { cn } from '../../utils/cn';

export default function CredentialsSection() {
  const [activeTab, setActiveTab] = useState('internships');

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FCFBF7]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center font-serif text-[2.75rem] sm:text-[3.5rem] leading-[1.08] tracking-[-0.02em] text-[#181818]">
          Credentials &amp; Experience
        </h2>

        {/* Soft Peach Arch / Dome matching Screenshot #7 */}
        <div className="mt-10 relative peach-dome-bg rounded-[48px] sm:rounded-[160px] px-6 sm:px-14 py-14 sm:py-20 text-center overflow-hidden border border-[#F3D8C6]/60">
          {/* Floating Circular Credential Badges around the dome */}
          <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-md absolute top-7 left-1/2 -translate-x-1/2 text-[#D97736]">
            <Cloud className="w-5 h-5" />
          </div>
          <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-md absolute top-24 left-20 text-[#2563EB]">
            <Briefcase className="w-5 h-5" />
          </div>
          <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-md absolute top-24 right-20 text-[#16A34A]">
            <Database className="w-5 h-5" />
          </div>
          <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-md absolute bottom-12 left-28 text-[#9333EA]">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-md absolute bottom-12 right-28 text-[#E11D48]">
            <ShieldCheck className="w-5 h-5" />
          </div>

          <h3 className="font-serif text-[2rem] sm:text-[2.75rem] leading-tight text-[#181818] max-w-xl mx-auto">
            Engineering That Delivers – End to End
          </h3>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#525252] max-w-lg mx-auto">
            Grounded in real-world Machine Learning, Google Cloud Generative AI, and Python
            Full-Stack internships alongside Cisco and Infosys certifications.
          </p>

          {/* Toggle Pills */}
          <div className="mt-8 inline-flex items-center p-1 bg-white/90 rounded-full border border-black/10 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('internships')}
              className={cn(
                'px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all',
                activeTab === 'internships'
                  ? 'bg-[#181818] text-white shadow-sm'
                  : 'text-[#525252] hover:text-[#181818]'
              )}
            >
              Internships ({RESUME_DATA.internships.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('certifications')}
              className={cn(
                'px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all',
                activeTab === 'certifications'
                  ? 'bg-[#181818] text-white shadow-sm'
                  : 'text-[#525252] hover:text-[#181818]'
              )}
            >
              Certifications ({RESUME_DATA.certifications.length})
            </button>
          </div>
        </div>

        {/* Cards Grid for Selected Tab */}
        {activeTab === 'internships' ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {RESUME_DATA.internships.map((item) => (
              <article
                key={`${item.role}-${item.company}`}
                className="bg-white rounded-[22px] p-6 border border-black/[0.06] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#D97736] bg-[#FDF1E8] px-3 py-1 rounded-full">
                    {item.period}
                  </span>
                  <h4 className="mt-4 font-serif text-[1.4rem] leading-snug text-[#181818]">
                    {item.role}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#666666]">
                    {item.company} • {item.program}
                  </p>
                  <ul className="mt-4 space-y-2 text-[13px] leading-relaxed text-[#525252]">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D97736] mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESUME_DATA.certifications.map((cert) => (
              <article
                key={cert.title}
                className="bg-white rounded-[20px] p-5 border border-black/[0.06] shadow-sm flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-full bg-[#FDF1E8] flex items-center justify-center shrink-0 text-[#D97736]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-[1.2rem] text-[#181818] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#777777]">
                    {cert.issuer}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
