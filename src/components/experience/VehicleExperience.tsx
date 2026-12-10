import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { SERVICES } from '../../config/services';
import { StudioButton } from '../ui/StudioButton';
import { useAdaptiveQuality } from '../../hooks/useAdaptiveQuality';
import { useExperienceState } from '../../hooks/useExperienceState';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { VehicleScene } from './VehicleScene';
import { HotspotOverlay } from './HotspotOverlay';
import { ConnectorLine } from './ConnectorLine';
import { ServiceOverlay } from './ServiceOverlay';
import { ExperienceControls } from './ExperienceControls';
import { LoadingScreen } from './LoadingScreen';
import { ExperienceFallback } from './ExperienceFallback';

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

interface VehicleExperienceProps {
  onBookService: (serviceId: string) => void;
}

export function VehicleExperience({ onBookService }: VehicleExperienceProps) {
  const quality = useAdaptiveQuality();
  const reducedMotion = useReducedMotion();
  const controller = useExperienceState(quality.isCoarsePointer);
  const services = SERVICES;

  const containerRef = useRef<HTMLElement | null>(null);
  const hotspotRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 1440, height: 900 });
  const [modelReady, setModelReady] = useState(false);
  const [isActiveViewport, setIsActiveViewport] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);
  const [anchorScreen, setAnchorScreen] = useState<{
    x: number;
    y: number;
    visible: boolean;
  }>({ x: 0, y: 0, visible: false });

  // Track container dimensions for ConnectorLine SVG
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      setContainerSize({ width: el.clientWidth, height: el.clientHeight });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pause rendering when scrolled out of view or browser tab is hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsActiveViewport(entry.isIntersecting && !document.hidden);
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    const onVis = () => {
      setIsActiveViewport(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVis);

    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 180);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', onScroll);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleScreenPos = useCallback(
    (_id: string, coords: { x: number; y: number; visible: boolean }) => {
      setAnchorScreen((prev) => {
        if (
          Math.abs(prev.x - coords.x) < 1 &&
          Math.abs(prev.y - coords.y) < 1 &&
          prev.visible === coords.visible
        ) {
          return prev;
        }
        return coords;
      });
    },
    []
  );

  if (!quality.webglSupported) {
    return (
      <section id="experience">
        <ExperienceFallback services={services} onBookService={onBookService} />
      </section>
    );
  }

  const hasActiveService = controller.activeService !== null;

  return (
    <section
      id="experience"
      ref={containerRef}
      aria-label="Interactive 3D Vehicle Detailing Studio"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#08090B]"
    >
      {/* 3D WebGL Canvas */}
      <div
        className="h-full w-full"
        onPointerDown={(e) => {
          pointerDownRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const down = pointerDownRef.current;
          pointerDownRef.current = null;
          if (!down || !controller.activeService) return;
          const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
          // Only dismiss on a genuine click/tap (< 6px movement), not an orbit drag
          if (dist < 6) {
            controller.dismissService();
          }
        }}
      >
        <WebGLErrorBoundary
          fallback={
            <ExperienceFallback services={services} onBookService={onBookService} />
          }
        >
          <VehicleScene
            controller={controller}
            services={services}
            quality={quality}
            reducedMotion={reducedMotion}
            isActiveViewport={isActiveViewport && !isScrolling}
            hotspotRefs={hotspotRefs}
            onModelLoaded={() => setModelReady(true)}
            onScreenPositionUpdate={handleScreenPos}
          />
        </WebGLErrorBoundary>
      </div>

      {/* 3D-Projected Hotspot DOM Layer */}
      <HotspotOverlay
        services={services}
        activeServiceId={controller.activeService?.id ?? null}
        hoveredHotspotId={controller.hoveredHotspotId}
        isCoarsePointer={quality.isCoarsePointer}
        hotspotRefs={hotspotRefs}
        onPointerEnter={controller.onHotspotPointerEnter}
        onPointerLeave={controller.onHotspotPointerLeave}
        onSelect={(id) => controller.selectService(id, true)}
      />

      {/* Loading overlay */}
      <LoadingScreen isReady={modelReady} />

      {/* Hero Editorial Headline - positioned high so vehicle sits unobstructed below vertical center */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[calc(var(--nav-height)+1.25rem)] z-20 transition-opacity duration-500 sm:top-[calc(var(--nav-height)+2rem)] ${
          hasActiveService ? 'opacity-15 sm:opacity-20' : 'opacity-100'
        }`}
      >
        <div className="container-studio flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono-tech text-[11px] tracking-[0.22em] text-[#c9a96e] uppercase">
              00 / Automotive Surface Architecture
            </p>
            <h1 className="font-display text-5xl leading-[0.9] font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-7xl lg:text-[5.25rem]">
              PERFECTION. ENGINEERED.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#92979f] sm:text-[15px]">
              Precision automotive detailing, advanced surface protection, and
              uncompromising craftsmanship.
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-3">
            <StudioButton
              variant="accent"
              onClick={() => controller.selectService(services[0].id, true)}
              className="min-h-[44px] gap-2 px-5 py-2.5 font-mono-tech text-[11px] tracking-[0.15em] text-[#f4f4f2] uppercase"
            >
              Explore the Experience
              <ArrowDownRight className="h-3.5 w-3.5 text-[#c9a96e]" />
            </StudioButton>
            <StudioButton
              href="#booking"
              className="min-h-[44px] px-5 py-2.5 font-mono-tech text-[11px] tracking-[0.15em] text-[#f4f4f2] uppercase"
            >
              Book a Detailing Session
            </StudioButton>
          </div>
        </div>
      </div>

      {/* Animated Technical Connector Line */}
      {controller.activeService && (
        <ConnectorLine
          anchorX={anchorScreen.x}
          anchorY={anchorScreen.y}
          visible={anchorScreen.visible}
          placement={controller.activeService.panelPlacement}
          containerWidth={containerSize.width}
          containerHeight={containerSize.height}
        />
      )}

      {/* Stylized Service Information Overlay */}
      <ServiceOverlay
        service={controller.activeService}
        selectedWrapId={controller.selectedWrapId}
        onSelectWrap={controller.setSelectedWrapId}
        onBookService={onBookService}
        onDismiss={controller.dismissService}
        onPointerEnter={controller.onPanelPointerEnter}
        onPointerLeave={controller.onPanelPointerLeave}
        isMobile={quality.isMobile}
      />

      {/* Bottom Exploration Interface */}
      {(!quality.isMobile || !hasActiveService) && (
        <ExperienceControls
          services={services}
          activeService={controller.activeService}
          onSelectService={(id) => controller.selectService(id, true)}
          onStepService={controller.stepService}
          onResetCamera={controller.resetCamera}
          isRotationPaused={controller.isRotationPaused}
          onToggleRotation={controller.toggleRotationPause}
          azimuthDeg={controller.cameraAzimuthDeg}
        />
      )}
    </section>
  );
}
