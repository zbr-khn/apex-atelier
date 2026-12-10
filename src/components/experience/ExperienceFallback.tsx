import { ArrowRight } from 'lucide-react';
import type { ServiceConfig } from '../../config/services';

interface ExperienceFallbackProps {
  services: ServiceConfig[];
  onBookService: (id: string) => void;
}

export function ExperienceFallback({
  services,
  onBookService,
}: ExperienceFallbackProps) {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-end bg-[#08090B] pt-28 pb-16">
      <img
        src="/images/philosophy-studio.jpg"
        alt="Apex Atelier dark automotive detailing studio"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-[#08090B]/80" />

      <div className="container-studio relative z-10">
        <p className="mb-3 font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
          Studio Overview · Interactive Fallback
        </p>
        <h1 className="font-display text-5xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-7xl">
          PERFECTION. ENGINEERED.
        </h1>
        <p className="mt-4 max-w-xl text-base text-[#92979f]">
          Precision automotive detailing, advanced surface protection, and
          uncompromising craftsmanship.
        </p>

        <div className="mt-10 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <div
              key={s.id}
              className="flex flex-col justify-between bg-[#0c0e12] p-5"
            >
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#c9a96e] uppercase">
                  {s.index} / {s.category}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#f4f4f2] uppercase">
                  {s.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#92979f]">
                  {s.shortDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBookService(s.id)}
                className="btn-tactile mt-4 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#f4f4f2] uppercase hover:text-[#c9a96e]"
              >
                Reserve Bay <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
