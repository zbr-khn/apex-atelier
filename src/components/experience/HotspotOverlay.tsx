import type { MutableRefObject } from 'react';
import {
  Armchair,
  Disc,
  Droplets,
  Layers,
  Palette,
  Shield,
  Sparkles,
} from 'lucide-react';
import type { ServiceConfig } from '../../config/services';

interface HotspotOverlayProps {
  services: ServiceConfig[];
  activeServiceId: string | null;
  hoveredHotspotId: string | null;
  isCoarsePointer: boolean;
  hotspotRefs: MutableRefObject<Map<string, HTMLDivElement>>;
  onPointerEnter: (id: string) => void;
  onPointerLeave: (id: string) => void;
  onSelect: (id: string) => void;
}

const ICONS = {
  droplets: Droplets,
  shield: Shield,
  sparkles: Sparkles,
  layers: Layers,
  armchair: Armchair,
  palette: Palette,
  disc: Disc,
};

export function HotspotOverlay({
  services,
  activeServiceId,
  hoveredHotspotId,
  isCoarsePointer,
  hotspotRefs,
  onPointerEnter,
  onPointerLeave,
  onSelect,
}: HotspotOverlayProps) {
  return (
    <div
      aria-label="Vehicle service hotspots"
      className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
    >
      {services.map((service) => {
        const isActive = activeServiceId === service.id;
        const isHovered = hoveredHotspotId === service.id;
        const Icon = ICONS[service.icon];

        return (
          <div
            key={service.id}
            ref={(node) => {
              if (node) {
                hotspotRefs.current.set(service.id, node);
              } else {
                hotspotRefs.current.delete(service.id);
              }
            }}
            className="absolute top-0 left-0 flex items-center justify-center transition-opacity duration-300"
            style={{ width: 46, height: 46, opacity: 0 }}
          >
            {/* Breathing outer ring */}
            {!isActive && (
              <span
                aria-hidden="true"
                className="hotspot-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#c9a96e]/40"
              />
            )}

            {/* Outer technical ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border transition-all duration-300"
              style={{
                width: isActive || isHovered ? 44 : 40,
                height: isActive || isHovered ? 44 : 40,
                borderColor: isActive
                  ? 'rgba(201, 169, 110, 0.9)'
                  : isHovered
                    ? 'rgba(244, 244, 242, 0.55)'
                    : 'rgba(255, 255, 255, 0.22)',
              }}
            />

            {/* Accessible 44px hit target */}
            <button
              type="button"
              aria-label={`${service.index} ${service.name} · ${service.category}`}
              aria-pressed={isActive}
              onPointerEnter={() =>
                !isCoarsePointer && onPointerEnter(service.id)
              }
              onPointerLeave={() =>
                !isCoarsePointer && onPointerLeave(service.id)
              }
              onClick={(e) => {
                e.stopPropagation();
                onSelect(service.id);
              }}
              className="btn-tactile group relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-transparent focus-visible:outline-none"
            >
              <span
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full border transition-transform duration-200"
                style={{
                  backgroundColor: isActive
                    ? 'rgba(201, 169, 110, 0.22)'
                    : 'rgba(10, 12, 16, 0.78)',
                  borderColor: isActive
                    ? '#c9a96e'
                    : isHovered
                      ? '#f4f4f2'
                      : 'rgba(255, 255, 255, 0.28)',
                  color: isActive ? '#dfc38e' : '#f4f4f2',
                  transform: isActive || isHovered ? 'scale(1.08)' : 'scale(1)',
                }}
              >
                <Icon className="h-3.5 w-3.5 stroke-[1.6]" />
              </span>

              {/* Desktop hover tooltip */}
              {!isCoarsePointer && !isActive && (
                <span className="pointer-events-none absolute left-full ml-2.5 hidden whitespace-nowrap border border-white/15 bg-[#0a0c10]/90 px-2 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#f4f4f2] uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
                  {service.index} · {service.shortName}
                </span>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
