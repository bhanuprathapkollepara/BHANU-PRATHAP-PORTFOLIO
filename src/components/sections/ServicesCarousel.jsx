import { useEffect, useRef } from 'react';
import { Layers, Sparkles, MousePointerClick, Eye, Cpu } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

function ServiceCornerIcon({ type }) {
  const IconMap = {
    layers: Layers,
    sparkles: Sparkles,
    cursor: MousePointerClick,
    eye: Eye,
    cpu: Cpu,
  };
  const Icon = IconMap[type] || Layers;

  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      {/* Orange corner brackets matching reference */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#D97736]" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#D97736]" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#D97736]" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#D97736]" />
      <Icon className="w-5 h-5 text-[#D97736] stroke-[1.6]" />
    </div>
  );
}

export default function ServicesCarousel() {
  const services = RESUME_DATA.services;
  const trackRef = useRef(null);

  useEffect(() => {
    let frameId;

    const updateCurve = () => {
      if (!trackRef.current) return;

      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const cards = trackRef.current.querySelectorAll('article');
      const viewportCenter = window.innerWidth / 2;

      cards.forEach((card) => {
        if (!isDesktop) {
          card.style.transform = '';
          card.style.zIndex = '';
          card.style.opacity = '';
          return;
        }

        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = (cardCenter - viewportCenter) / Math.max(rect.width * 1.08, 1);
        const clampedDistance = Math.max(-2.15, Math.min(2.15, distance));

        if (Math.abs(clampedDistance) < 0.25) {
          card.style.transform = 'perspective(1100px) translateY(-2px) rotateY(0deg) scale(1)';
        } else {
          const curve = clampedDistance * -20;
          const scale = 0.92 - Math.min(Math.abs(clampedDistance) * 0.035, 0.1);
          card.style.transform = `perspective(1100px) translateY(${Math.abs(clampedDistance) * 3}px) rotateY(${curve}deg) scale(${scale})`;
        }

        card.style.zIndex = String(30 - Math.round(Math.abs(clampedDistance) * 8));
        card.style.opacity = String(Math.abs(clampedDistance) > 2.05 ? 0.72 : 1);
      });

      frameId = requestAnimationFrame(updateCurve);
    };

    updateCurve();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="py-14 sm:py-20 overflow-hidden bg-[#FCFBF7]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="font-serif text-[18px] text-[#525252]">What I Do</p>
        <h2 className="mt-2 font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[3.85rem] leading-[1.08] tracking-[-0.02em] text-[#181818]">
          Services I offer to bring your
          <br className="hidden sm:block" /> vision to life.
        </h2>
      </div>

      {/* Infinite Right-to-Left Service Marquee */}
      <div className="mt-12 sm:mt-16 overflow-hidden px-0 pb-2 pt-2" style={{ perspective: '1200px' }}>
        <div ref={trackRef} className="animate-marquee flex w-max items-center gap-4 px-2">
          {[...services, ...services].map((service, idx) => (
            <article
              key={`${service.id}-${idx}`}
              className="w-[270px] shrink-0 sm:w-[300px] lg:w-[300px] bg-[#232323] text-white rounded-[22px] p-6 sm:p-7 min-h-[250px] flex flex-col justify-between dark-card-glow border border-white/[0.06] transition-[transform,opacity,border-color] duration-75 ease-linear hover:border-[#D97736]/40 origin-center"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <div>
                <ServiceCornerIcon type={service.iconType} />
                <h3 className="mt-6 font-serif text-[1.6rem] leading-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#B8B8B8]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
