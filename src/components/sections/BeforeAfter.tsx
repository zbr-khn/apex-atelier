import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { StudioButton } from '../ui/StudioButton';

interface ComparisonPreset {
  id: string;
  label: string;
  image: string;
  alt: string;
  beforeNote: string;
  afterNote: string;
  defectType: 'swirls' | 'grime' | 'leather-sheen' | 'brake-dust';
}

const COMPARISONS: ComparisonPreset[] = [
  {
    id: 'paint-correction',
    label: 'Paint Correction',
    image: '/images/process-treatment.jpg',
    alt: 'Dark sculpted sports car hood under studio strip lighting',
    beforeNote: 'Micro-marring, wash swirls & diffused reflection',
    afterNote: 'Multi-stage leveled clearcoat with razor-sharp CRI reflection',
    defectType: 'swirls',
  },
  {
    id: 'exterior-detailing',
    label: 'Exterior Detailing',
    image: '/images/philosophy-studio.jpg',
    alt: 'Dark supercar exterior finish in studio lighting',
    beforeNote: 'Mineral water spotting & road film haze',
    afterNote: 'Chemically decontaminated, 9H nano-quartz sealed',
    defectType: 'grime',
  },
  {
    id: 'interior-restoration',
    label: 'Interior Restoration',
    image: '/images/gallery-interior.jpg',
    alt: 'Luxury sports car leather and carbon fiber cabin',
    beforeNote: 'Oily UV sheen & compressed leather grain',
    afterNote: 'Dry-steam extracted OEM matte finish',
    defectType: 'leather-sheen',
  },
  {
    id: 'alloy-wheel-care',
    label: 'Alloy Wheel Cleaning',
    image: '/images/gallery-wheel.jpg',
    alt: 'Forged alloy wheel and carbon-ceramic brake caliper',
    beforeNote: 'Sintered brake dust & rotor oxidation',
    afterNote: '800°C thermal ceramic sealed',
    defectType: 'brake-dust',
  },
];

function BeforeDefectOverlay({
  type,
}: {
  type: ComparisonPreset['defectType'];
}) {
  if (type === 'swirls') {
    return (
      <>
        {/* Fine circular wash-swirl spiderwebbing around specular studio lights */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55 mix-blend-screen"
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="swirl-pattern"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="80"
                cy="80"
                r="18"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.7"
                strokeDasharray="14 9 22 11"
              />
              <circle
                cx="80"
                cy="80"
                r="32"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.6"
                strokeDasharray="19 13 8 15"
              />
              <circle
                cx="80"
                cy="80"
                r="48"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="0.6"
                strokeDasharray="28 18 12 20"
              />
              <circle
                cx="80"
                cy="80"
                r="66"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.5"
                strokeDasharray="34 22 16 24"
              />
            </pattern>
          </defs>
          <rect width="800" height="450" fill="url(#swirl-pattern)" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#181a1f]/25 mix-blend-lighten"
        />
      </>
    );
  }

  if (type === 'grime') {
    return (
      <>
        {/* Mineral water spots & road film haze */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(circle at 22% 34%, rgba(215,220,225,0.28) 0 1.5px, transparent 3px), radial-gradient(circle at 58% 62%, rgba(215,220,225,0.22) 0 2px, transparent 4px), radial-gradient(circle at 74% 28%, rgba(215,220,225,0.24) 0 1.5px, transparent 3.5px), radial-gradient(circle at 38% 78%, rgba(215,220,225,0.2) 0 2.5px, transparent 5px)',
            backgroundSize: '140px 120px, 190px 150px, 110px 95px, 210px 170px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2a2722]/45 to-transparent"
        />
      </>
    );
  }

  if (type === 'leather-sheen') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 45% 45%, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 45%, transparent 75%)',
        }}
      />
    );
  }

  // brake-dust
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55 mix-blend-multiply"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(45, 34, 26, 0.85) 10%, rgba(28, 22, 18, 0.55) 48%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 48% 50%, rgba(110,82,58,0.35) 0 1px, transparent 2.5px)',
          backgroundSize: '18px 18px',
        }}
      />
    </>
  );
}

export function BeforeAfter() {
  const [selectedId, setSelectedId] = useState(COMPARISONS[0].id);
  const [splitPct, setSplitPct] = useState(50);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const active =
    COMPARISONS.find((c) => c.id === selectedId) ?? COMPARISONS[0];

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(0, Math.min(100, pct)));
  };

  // Fade out Before badge as slider approaches left edge (0%), and After badge as slider approaches right edge (100%)
  const beforeBadgeOpacity = Math.max(0, Math.min(1, (splitPct - 8) / 14));
  const afterBadgeOpacity = Math.max(0, Math.min(1, (92 - splitPct) / 14));

  return (
    <section className="border-t border-white/10 bg-[#101216] py-20 sm:py-28">
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
              04 / Optical Clarity Comparison
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
              BEFORE &amp; AFTER
            </h2>
          </div>

          {/* Preset Selector */}
          <div className="flex flex-wrap gap-2">
            {COMPARISONS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <StudioButton
                  key={item.id}
                  variant={isSelected ? 'accent' : 'subtle'}
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className="min-h-[42px] px-3.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase"
                  style={{
                    color: isSelected ? '#f4f4f2' : '#92979f',
                  }}
                >
                  {item.label}
                </StudioButton>
              );
            })}
          </div>
        </div>

        {/* Interactive Comparison Frame */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${active.label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(splitPct)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(0, p - 4));
            if (e.key === 'ArrowRight')
              setSplitPct((p) => Math.min(100, p + 4));
          }}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          className="relative mt-10 aspect-[16/9] max-h-[580px] w-full cursor-ew-resize select-none overflow-hidden border border-white/12 bg-[#08090B] touch-pan-y"
        >
          {/* AFTER (Full clarity studio finish, clipped to right of divider) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
          >
            <img
              src={active.image}
              alt={`${active.alt} - corrected finish`}
              draggable={false}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute top-4 right-4 border border-[#c9a96e]/40 bg-[#08090B]/90 px-3 py-1.5 transition-opacity duration-150"
              style={{ opacity: afterBadgeOpacity }}
            >
              <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#c9a96e] uppercase">
                After · {active.afterNote}
              </span>
            </div>
          </div>

          {/* BEFORE (Untreated surface defect overlay, clipped to left of divider) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={active.image}
              alt={`${active.alt} - untreated surface demonstration`}
              draggable={false}
              className="h-full w-full object-cover brightness-[0.84] contrast-[0.82] saturate-[0.76]"
            />
            <BeforeDefectOverlay type={active.defectType} />
            <div
              className="pointer-events-none absolute top-4 left-4 border border-white/15 bg-[#08090B]/90 px-3 py-1.5 transition-opacity duration-150"
              style={{ opacity: beforeBadgeOpacity }}
            >
              <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase">
                Before · {active.beforeNote}
              </span>
            </div>
          </div>

          {/* Divider Line + Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#c9a96e]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a96e] bg-[#08090B]/90 text-[#f4f4f2]">
              <MoveHorizontal className="h-4 w-4 text-[#c9a96e]" />
            </div>
          </div>
        </div>

        <p className="mt-3 font-mono-tech text-[10px] tracking-[0.12em] text-[#5a5f68] uppercase">
          Interactive optical simulation illustrating defect leveling and gloss clarity. Drag handle or use arrow keys.
        </p>
      </div>
    </section>
  );
}
