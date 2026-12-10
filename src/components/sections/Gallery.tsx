import { useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Disc,
  Gauge,
  Shield,
  Sparkles,
} from 'lucide-react';
import CardSwap, {
  type CardSwapHandle,
  type CardSwapItem,
} from '../ui/CardSwap';
import { StudioButton } from '../ui/StudioButton';

interface AtelierGalleryFrame extends CardSwapItem {
  code: string;
  spec: string;
}

const GALLERY_FRAMES: AtelierGalleryFrame[] = [
  {
    code: '01 / 05',
    title: 'Primary Inspection Bay',
    spec: '95+ CRI LINEAR OVERHEAD LIGHTING · MATTE CARBON FINISH',
    image: '/images/philosophy-studio.jpg',
    alt: 'Matte black and carbon fiber supercar inside Apex Atelier inspection bay',
    icon: <Camera className="h-3.5 w-3.5" />,
  },
  {
    code: '02 / 05',
    title: 'Forged Wheel & Caliper Bay',
    spec: '800°C THERMAL CERAMIC · CARBON-CERAMIC ROTOR CARE',
    image: '/images/gallery-wheel.jpg',
    alt: 'Forged alloy wheel, cross-drilled carbon-ceramic rotor, and titanium brake caliper',
    icon: <Disc className="h-3.5 w-3.5" />,
  },
  {
    code: '03 / 05',
    title: 'Ultrasonic Depth Mapping',
    spec: 'MICRON CLEARCOAT VERIFICATION PRIOR TO LEVELING',
    image: '/images/process-inspection.jpg',
    alt: 'Ultrasonic paint thickness gauge on sculpted dark sports car fender',
    icon: <Gauge className="h-3.5 w-3.5" />,
  },
  {
    code: '04 / 05',
    title: 'Multi-Stage Correction',
    spec: 'DUAL-ACTION FINISHING · ZERO-SWIRL OPTICAL CLARITY',
    image: '/images/process-treatment.jpg',
    alt: 'Dual-action rotary polishing on a dark automotive hood under strip lights',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
  {
    code: '05 / 05',
    title: 'Cabin & Alcantara Preservation',
    spec: 'DRY STEAM EXTRACTION · OEM MATTE LEATHER CONDITIONING',
    image: '/images/gallery-interior.jpg',
    alt: 'Hand-stitched black leather steering wheel, Alcantara, and matte carbon trim',
    icon: <Shield className="h-3.5 w-3.5" />,
  },
];

export function Gallery() {
  const swapRef = useRef<CardSwapHandle | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: coarse)').matches;
  const current = GALLERY_FRAMES[activeIndex] ?? GALLERY_FRAMES[0];

  return (
    <section
      id="gallery"
      className="overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
              05 / Editorial Gallery
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
              INSIDE THE ATELIER
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92979f]">
            Controlled studio architecture designed around paint inspection,
            forged hardware, and quiet material craftsmanship.
          </p>
        </div>

        {/* Split Editorial Layout: Technical Frame Info + Interactive CardSwap Stack */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Active Frame Details & Stepper Controls */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#c9a96e]">
                {current.code}
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-3 font-mono-tech text-[11px] tracking-[0.14em] text-[#92979f] uppercase">
                {current.spec}
              </p>
              <div className="my-6 h-px w-16 bg-white/15" />
              <p className="text-sm leading-relaxed text-[#92979f]">
                Drag or fling the front frame, click any recessed plate in the
                stack, or use the controls below to cycle through our studio
                bays.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <StudioButton
                onClick={() => swapRef.current?.prev()}
                aria-label="Previous gallery plate"
                className="h-11 w-11 text-[#f4f4f2]"
              >
                <ChevronLeft className="h-4 w-4" />
              </StudioButton>
              <StudioButton
                onClick={() => swapRef.current?.next()}
                aria-label="Next gallery plate"
                className="h-11 w-11 text-[#f4f4f2]"
              >
                <ChevronRight className="h-4 w-4" />
              </StudioButton>
              <span className="ml-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#5a5f68] uppercase">
                Drag · Click · Arrow Keys
              </span>
            </div>
          </div>

          {/* Right: React Bits CardSwap Stack */}
          <div className="relative h-[420px] w-full sm:h-[500px] lg:col-span-7">
            <CardSwap
              ref={swapRef}
              items={GALLERY_FRAMES}
              width={500}
              height={360}
              cardDistance={48}
              verticalDistance={54}
              depth={85}
              skewAmount={5}
              visibleCards={4}
              delay={4500}
              autoplay={!isMobile}
              pauseOnHover={true}
              draggable={true}
              cardRadius={4}
              theme="dark"
              onChange={(idx) => setActiveIndex(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
