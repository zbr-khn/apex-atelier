import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { ServiceConfig } from '../../config/services';
import { StudioButton } from '../ui/StudioButton';

interface ExperienceControlsProps {
  services: ServiceConfig[];
  activeService: ServiceConfig | null;
  onSelectService: (id: string) => void;
  onStepService: (dir: 1 | -1) => void;
  onResetCamera: () => void;
  isRotationPaused: boolean;
  onToggleRotation: () => void;
  azimuthDeg: number;
}

export function ExperienceControls({
  services,
  activeService,
  onSelectService,
  onStepService,
  onResetCamera,
  isRotationPaused,
  onToggleRotation,
  azimuthDeg,
}: ExperienceControlsProps) {
  const activeIdx = activeService
    ? services.findIndex((s) => s.id === activeService.id)
    : -1;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-5 sm:px-8 sm:pb-7">
      <div className="container-studio pointer-events-auto flex flex-col gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Exploration Instruction */}
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9a96e]" />
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#92979f] uppercase">
            Explore the vehicle to discover our services
          </span>
        </div>

        {/* Right: Service Stepper + Camera & Azimuth Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          <div className="flex items-center border border-white/15 bg-[#0a0c10]/92">
            <button
              type="button"
              onClick={() => onStepService(-1)}
              aria-label="Previous service"
              className="btn-tactile flex h-10 w-10 cursor-pointer items-center justify-center text-[#92979f] hover:text-[#f4f4f2]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <label className="sr-only" htmlFor="service-quick-select">
              Select a detailing service
            </label>
            <select
              id="service-quick-select"
              value={activeService?.id ?? ''}
              onChange={(e) => {
                if (e.target.value) {
                  onSelectService(e.target.value);
                } else {
                  onResetCamera();
                }
              }}
              className="h-10 cursor-pointer bg-transparent px-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#f4f4f2] uppercase focus:outline-none"
            >
              <option value="" className="bg-[#101216] text-[#92979f]">
                Overview ({services.length} Services)
              </option>
              {services.map((s) => (
                <option
                  key={s.id}
                  value={s.id}
                  className="bg-[#101216] text-[#f4f4f2]"
                >
                  {s.index} · {s.shortName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => onStepService(1)}
              aria-label="Next service"
              className="btn-tactile flex h-10 w-10 cursor-pointer items-center justify-center text-[#92979f] hover:text-[#f4f4f2]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span className="hidden font-mono-tech text-[11px] tracking-[0.12em] text-[#92979f] xl:inline">
            {activeIdx >= 0
              ? `${String(activeIdx + 1).padStart(2, '0')} / ${String(services.length).padStart(2, '0')}`
              : `00 / ${String(services.length).padStart(2, '0')}`}
          </span>

          <span
            aria-label={`Viewing angle ${azimuthDeg} degrees`}
            className="hidden border border-white/10 bg-[#0a0c10]/70 px-2.5 py-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#92979f] sm:inline-block"
          >
            {String(azimuthDeg).padStart(3, '0')}° AZM
          </span>

          <StudioButton
            onClick={onToggleRotation}
            aria-label={
              isRotationPaused ? 'Resume studio rotation' : 'Pause studio rotation'
            }
            aria-pressed={isRotationPaused}
            className="h-10 w-10 text-[#92979f] hover:text-[#f4f4f2]"
          >
            {isRotationPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </StudioButton>

          <StudioButton
            onClick={onResetCamera}
            aria-label="Reset camera to overview"
            className="h-10 gap-1.5 px-3 font-mono-tech text-[10px] tracking-[0.14em] text-[#92979f] uppercase hover:text-[#f4f4f2]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </StudioButton>
        </div>
      </div>
    </div>
  );
}
