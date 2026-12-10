import { useCallback, useEffect, useRef, useState } from 'react';
import { WRAP_SWATCHES } from '../config/vehicleAssets';
import { SERVICES, type ServiceConfig } from '../config/services';

export type ExperienceState =
  | 'IDLE'
  | 'HOVER_INTENT'
  | 'FOCUSING'
  | 'SERVICE_ACTIVE'
  | 'RETURNING'
  | 'MANUAL_EXPLORATION';

export interface ExperienceController {
  state: ExperienceState;
  activeService: ServiceConfig | null;
  hoveredHotspotId: string | null;
  isLocked: boolean;
  isRotationPaused: boolean;
  selectedWrapId: string;
  paintCorrectionSplit: number;
  cameraAzimuthDeg: number;
  resetCounter: number;
  setCameraAzimuthDeg: (deg: number) => void;
  onHotspotPointerEnter: (serviceId: string) => void;
  onHotspotPointerLeave: (serviceId: string) => void;
  onPanelPointerEnter: () => void;
  onPanelPointerLeave: () => void;
  selectService: (serviceId: string, lock?: boolean) => void;
  stepService: (direction: 1 | -1) => void;
  dismissService: () => void;
  resetCamera: () => void;
  toggleRotationPause: () => void;
  setSelectedWrapId: (id: string) => void;
  setPaintCorrectionSplit: (val: number) => void;
  onManualDragStart: () => void;
  onManualDragEnd: () => void;
  onCameraTransitionComplete: () => void;
}

const MANUAL_RESUME_DELAY_MS = 2200;

export function useExperienceState(isCoarsePointer: boolean): ExperienceController {
  const [state, setState] = useState<ExperienceState>('IDLE');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isRotationPaused, setIsRotationPaused] = useState<boolean>(false);
  const [selectedWrapId, setSelectedWrapId] = useState<string>(WRAP_SWATCHES[0].id);
  const [paintCorrectionSplit, setPaintCorrectionSplit] = useState<number>(0.52);
  const [cameraAzimuthDeg, setCameraAzimuthDeg] = useState<number>(45);
  const [resetCounter, setResetCounter] = useState<number>(0);

  const manualResumeTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (manualResumeTimerRef.current !== null) {
      window.clearTimeout(manualResumeTimerRef.current);
      manualResumeTimerRef.current = null;
    }
  }, []);

  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? null;

  const dismissService = useCallback(() => {
    clearTimers();
    setIsLocked(false);
    setActiveServiceId(null);
    setHoveredHotspotId(null);
    setState('RETURNING');
  }, [clearTimers]);

  const resetCamera = useCallback(() => {
    clearTimers();
    setIsLocked(false);
    setActiveServiceId(null);
    setHoveredHotspotId(null);
    setResetCounter((c) => c + 1);
    setState('RETURNING');
  }, [clearTimers]);

  const selectService = useCallback(
    (serviceId: string, lock = true) => {
      clearTimers();
      setActiveServiceId(serviceId);
      setIsLocked(lock);
      setState('FOCUSING');
    },
    [clearTimers]
  );

  const stepService = useCallback(
    (direction: 1 | -1) => {
      if (SERVICES.length === 0) return;
      const currentIdx = SERVICES.findIndex((s) => s.id === activeServiceId);
      const nextIdx =
        currentIdx === -1
          ? direction === 1
            ? 0
            : SERVICES.length - 1
          : (currentIdx + direction + SERVICES.length) % SERVICES.length;
      selectService(SERVICES[nextIdx].id, true);
    },
    [activeServiceId, selectService]
  );

  // Hovering a hotspot highlights it & pauses idle rotation without moving the camera
  // (prevents cursor-leave zoom oscillation)
  const onHotspotPointerEnter = useCallback(
    (serviceId: string) => {
      if (isCoarsePointer) return;
      setHoveredHotspotId(serviceId);
      if (!activeServiceId) {
        setState('HOVER_INTENT');
      }
    },
    [isCoarsePointer, activeServiceId]
  );

  const onHotspotPointerLeave = useCallback(
    (serviceId: string) => {
      if (isCoarsePointer) return;
      setHoveredHotspotId((prev) => (prev === serviceId ? null : prev));
      if (!activeServiceId) {
        setState('IDLE');
      }
    },
    [isCoarsePointer, activeServiceId]
  );

  const onPanelPointerEnter = useCallback(() => {}, []);
  const onPanelPointerLeave = useCallback(() => {}, []);

  const onManualDragStart = useCallback(() => {
    if (manualResumeTimerRef.current !== null) {
      window.clearTimeout(manualResumeTimerRef.current);
      manualResumeTimerRef.current = null;
    }
    if (!activeServiceId) {
      setState('MANUAL_EXPLORATION');
    }
  }, [activeServiceId]);

  const onManualDragEnd = useCallback(() => {
    if (activeServiceId) return;
    if (manualResumeTimerRef.current !== null) {
      window.clearTimeout(manualResumeTimerRef.current);
    }
    manualResumeTimerRef.current = window.setTimeout(() => {
      setState((prev) => (prev === 'MANUAL_EXPLORATION' ? 'IDLE' : prev));
    }, MANUAL_RESUME_DELAY_MS);
  }, [activeServiceId]);

  const onCameraTransitionComplete = useCallback(() => {
    setState((prev) => {
      if (prev === 'FOCUSING') return 'SERVICE_ACTIVE';
      if (prev === 'RETURNING') return 'IDLE';
      return prev;
    });
  }, []);

  const toggleRotationPause = useCallback(() => {
    setIsRotationPaused((p) => !p);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (activeServiceId || isLocked)) {
        dismissService();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeServiceId, isLocked, dismissService]);

  useEffect(() => clearTimers, [clearTimers]);

  return {
    state,
    activeService,
    hoveredHotspotId,
    isLocked,
    isRotationPaused,
    selectedWrapId,
    paintCorrectionSplit,
    cameraAzimuthDeg,
    resetCounter,
    setCameraAzimuthDeg,
    onHotspotPointerEnter,
    onHotspotPointerLeave,
    onPanelPointerEnter,
    onPanelPointerLeave,
    selectService,
    stepService,
    dismissService,
    resetCamera,
    toggleRotationPause,
    setSelectedWrapId,
    setPaintCorrectionSplit,
    onManualDragStart,
    onManualDragEnd,
    onCameraTransitionComplete,
  };
}
