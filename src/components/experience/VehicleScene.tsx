import { Suspense, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OVERVIEW_CAMERA_PRESETS } from '../../config/cameraPresets';
import type { ServiceConfig } from '../../config/services';
import type { AdaptiveQuality } from '../../hooks/useAdaptiveQuality';
import type { ExperienceController } from '../../hooks/useExperienceState';
import { StudioLighting } from './StudioLighting';
import { StudioFloor } from './StudioFloor';
import { VehicleModel } from './VehicleModel';
import { CameraController } from './CameraController';
import { HotspotProjectionBridge } from './HotspotProjectionBridge';

interface VehicleSceneProps {
  controller: ExperienceController;
  services: ServiceConfig[];
  quality: AdaptiveQuality;
  reducedMotion: boolean;
  isActiveViewport: boolean;
  hotspotRefs: MutableRefObject<Map<string, HTMLDivElement>>;
  onModelLoaded: () => void;
  onScreenPositionUpdate: (
    id: string,
    coords: { x: number; y: number; visible: boolean }
  ) => void;
}

export function VehicleScene({
  controller,
  services,
  quality,
  reducedMotion,
  isActiveViewport,
  hotspotRefs,
  onModelLoaded,
  onScreenPositionUpdate,
}: VehicleSceneProps) {
  const initialCam =
    OVERVIEW_CAMERA_PRESETS.automotive[quality.isMobile ? 'mobile' : 'desktop'];

  return (
    <Canvas
      dpr={quality.isMobile ? [1, 1.25] : [1, 1.5]}
      frameloop={isActiveViewport ? 'always' : 'demand'}
      camera={{
        position: initialCam.position,
        fov: initialCam.fov,
        near: 0.1,
        far: 60,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      className="h-full w-full touch-pan-y"
    >
      <StudioLighting envResolution={quality.envResolution} />

      <StudioFloor />

      <Suspense fallback={null}>
        <VehicleModel
          selectedWrapId={controller.selectedWrapId}
          activeServiceId={controller.activeService?.id ?? null}
          onLoaded={onModelLoaded}
        />
      </Suspense>

      <HotspotProjectionBridge
        services={services}
        activeServiceId={controller.activeService?.id ?? null}
        hotspotRefs={hotspotRefs}
        onActiveScreenPos={onScreenPositionUpdate}
      />

      <CameraController
        activeService={controller.activeService}
        experienceState={controller.state}
        isRotationPaused={controller.isRotationPaused}
        isMobile={quality.isMobile}
        reducedMotion={reducedMotion}
        resetCounter={controller.resetCounter}
        onManualDragStart={controller.onManualDragStart}
        onManualDragEnd={controller.onManualDragEnd}
        onTransitionComplete={controller.onCameraTransitionComplete}
        onAzimuthChange={controller.setCameraAzimuthDeg}
      />
    </Canvas>
  );
}
