import { useState } from 'react';

const STAGES = [
  {
    num: '01',
    title: 'Inspection & Diagnosis',
    spec: 'ULTRASONIC THICKNESS · HIGH-CRI SPECTRUM',
    description:
      'Every panel is mapped for clearcoat depth, prior repaints, and subsurface defects under multi-Kelvin studio lighting before a single pad touches the paint.',
    image: '/images/process-inspection.jpg',
    alt: 'Ultrasonic paint depth gauge resting on a dark sports car fender',
  },
  {
    num: '02',
    title: 'Decontamination & Preparation',
    spec: 'DEIONIZED WATER · IRON CHELATION',
    description:
      'Zero-TDS deionized rinse, pH-neutral snow foam, ferrous fallout chelation, and fine-grade clay decontamination strip embedded contaminants safely.',
    image: '/images/philosophy-studio.jpg',
    alt: 'Dark sports car undergoing studio preparation under linear lighting',
  },
  {
    num: '03',
    title: 'Precision Treatment',
    spec: 'MICRON CORRECTION · TPU & 9H CERAMIC',
    description:
      'Multi-stage dual-action leveling restores optical clarity, followed by custom-wrapped self-healing PPF or infrared-cured 9H nano-quartz coating.',
    image: '/images/process-treatment.jpg',
    alt: 'Technician operating a dual-action polisher on a dark sports car hood',
  },
  {
    num: '04',
    title: 'Final Inspection & Delivery',
    spec: 'CURING VERIFICATION · HANDOVER DOSSIER',
    description:
      'After controlled thermal curing, panels are verified under 4000K/6500K inspection arcs and delivered with a documented maintenance protocol.',
    image: '/images/gallery-wheel.jpg',
    alt: 'Finished forged alloy wheel and carbon-ceramic brake assembly in dark studio',
  },
];

export function DetailingProcess() {
  const [activeStage, setActiveStage] = useState(0);
  const current = STAGES[activeStage];

  return (
    <section
      id="process"
      className="border-t border-white/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
              03 / The Process
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
              FOUR-STAGE DISCIPLINE
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92979f]">
            A repeatable, documented workflow engineered to eliminate guesswork
            and preserve original factory clearcoat.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Stage List */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-6">
            {STAGES.map((stage, idx) => {
              const isSelected = idx === activeStage;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  aria-expanded={isSelected}
                  className="btn-tactile flex w-full cursor-pointer items-start gap-5 py-6 text-left transition-colors"
                >
                  <span
                    className="font-mono-tech text-xs tracking-[0.16em] transition-colors"
                    style={{
                      color: isSelected ? '#c9a96e' : '#5a5f68',
                    }}
                  >
                    {stage.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className="font-display text-2xl font-bold tracking-[0.02em] uppercase transition-colors sm:text-3xl"
                        style={{
                          color: isSelected ? '#f4f4f2' : '#92979f',
                        }}
                      >
                        {stage.title}
                      </h3>
                      <span
                        className="h-px w-8 transition-all duration-300"
                        style={{
                          backgroundColor: isSelected
                            ? '#c9a96e'
                            : 'rgba(255,255,255,0.12)',
                          width: isSelected ? 40 : 20,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#5a5f68] uppercase">
                      {stage.spec}
                    </p>
                    {isSelected && (
                      <p className="mt-3 text-sm leading-relaxed text-[#92979f]">
                        {stage.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Photography */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-white/12 bg-[#101216]">
              <img
                key={current.image}
                src={current.image}
                alt={current.alt}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
