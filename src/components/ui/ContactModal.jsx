import { useState } from 'react';
import { X, Mail, Phone, Copy, Check, Send } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const { profile } = RESUME_DATA;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored when permission denied
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(message || 'Hi Bhanu, I saw your portfolio and would love to connect!');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-[#FCFBF7] rounded-[28px] p-6 sm:p-8 shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#181818] hover:bg-[#181818] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs uppercase tracking-widest font-semibold text-[#D97736]">
          Get in Touch
        </p>
        <h3
          id="contact-modal-title"
          className="mt-1 font-serif text-3xl sm:text-4xl text-[#181818]"
        >
          Let&apos;s build something great.
        </h3>
        <p className="mt-2 text-sm text-[#525252]">
          Open to Python Full-Stack, Backend (Django/FastAPI), and AI/ML Engineering roles.
        </p>

        {/* Direct Contact Chips */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2 bg-white border border-black/10 rounded-xl px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-[#D97736] shrink-0" />
              <span className="text-sm font-medium text-[#181818] truncate">{profile.email}</span>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-[#F4F1EA] hover:bg-[#E9E4D8] text-[#181818] shrink-0 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2.5 bg-white border border-black/10 rounded-xl px-4 py-3 text-sm font-medium text-[#181818] hover:border-[#D97736] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D97736] shrink-0" />
              <span>{profile.phone}</span>
            </a>
          </div>
        </div>

        {/* Quick Email Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <input
            type="text"
            placeholder="Your name"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="w-full bg-white border border-black/10 rounded-xl px-4 py-2.5 text-sm text-[#181818] placeholder:text-[#999999] focus:outline-none focus:border-[#D97736]"
          />
          <textarea
            rows={3}
            placeholder="Share a role, project idea, or message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-white border border-black/10 rounded-xl px-4 py-2.5 text-sm text-[#181818] placeholder:text-[#999999] focus:outline-none focus:border-[#D97736] resize-none"
          />
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#181818] hover:bg-[#D97736] text-white text-sm font-medium py-3 rounded-full transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Send via Email</span>
          </button>
        </form>
      </div>
    </div>
  );
}
