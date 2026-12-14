import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function Footer() {
  const { profile } = RESUME_DATA;

  return (
    <footer className="bg-[#161616] text-white py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-sm text-[#A3A3A3]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D97736]" />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D97736]" />
              <span>{profile.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-[#666666]">© {new Date().getFullYear()} {profile.fullName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
