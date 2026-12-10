import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../config/services';
import { StudioButton } from '../ui/StudioButton';

interface ServiceIndexProps {
  onBookService: (id: string) => void;
}

export function ServiceIndex({ onBookService }: ServiceIndexProps) {
  // Show the 8 core studio services (01–07 Automotive + 08 Superbike)
  const coreServices = SERVICES.slice(0, 8);

  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
              01 / Service Architecture
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
              ENGINEERED SURFACE PROGRAMS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92979f]">
            Every treatment is specified to your vehicle&apos;s paint chemistry,
            clearcoat thickness, and driving environment.
          </p>
        </div>

        {/* Technical Swiss Ledger List (Anti-Generic-Card-Grid) */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {coreServices.map((service) => (
            <div
              key={service.id}
              className="group grid grid-cols-1 gap-4 py-6 transition-colors md:grid-cols-12 md:items-center md:gap-6 md:py-7"
            >
              <div className="md:col-span-1">
                <span className="font-mono-tech text-xs tracking-[0.16em] text-[#c9a96e]">
                  {service.index}
                </span>
              </div>

              <div className="md:col-span-4">
                <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#5a5f68] uppercase">
                  {service.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-3xl">
                  {service.name}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#92979f]">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#5a5f68] uppercase md:hidden">
                  {service.durationSpec}
                </span>
                <StudioButton
                  onClick={() => onBookService(service.id)}
                  className="min-h-[44px] gap-1.5 px-4 font-mono-tech text-[11px] tracking-[0.14em] text-[#f4f4f2] uppercase hover:text-[#c9a96e]"
                >
                  Reserve
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </StudioButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
