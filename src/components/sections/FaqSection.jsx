import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { cn } from '../../utils/cn';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#FCFBF7]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Heading Column matching Screenshot #3 */}
        <div className="lg:col-span-5">
          <h2 className="font-serif text-[2.75rem] sm:text-[3.5rem] leading-[1.06] tracking-[-0.02em] text-[#181818]">
            Frequently
            <br />
            Asked Questions
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#555555] max-w-sm">
            Common questions about my engineering stack, AI projects, internships, and availability.
          </p>
        </div>

        {/* Right Accordion Stack inside Rounded Container */}
        <div className="lg:col-span-7 bg-[#F6F5F0] border border-black/[0.06] rounded-[24px] p-2.5 sm:p-3.5 space-y-2.5">
          {RESUME_DATA.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-[16px] border border-black/[0.04] shadow-[0_2px_8px_rgba(0,0,0,0.03)] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#181818]">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      'w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors',
                      isOpen
                        ? 'bg-[#181818] border-[#181818] text-white'
                        : 'bg-[#FAFAFA] border-black/10 text-[#666666]'
                    )}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[14px] leading-[1.65] text-[#555555]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
