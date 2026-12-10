import type { VehicleType } from './vehicleAssets';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const OVERVIEW_CAMERA_PRESETS: Record<
  VehicleType,
  { desktop: CameraPreset; mobile: CameraPreset }
> = {
  automotive: {
    desktop: {
      position: [3.85, 1.52, -3.95],
      target: [0, 0.62, 0.05],
      fov: 35,
    },
    mobile: {
      position: [5.65, 1.98, -5.85],
      target: [0, 0.78, 0.15],
      fov: 42,
    },
  },
};
