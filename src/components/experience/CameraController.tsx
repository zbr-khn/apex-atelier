import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import gsap from 'gsap';
import type { ServiceConfig } from '../../config/services';
import { OVERVIEW_CAMERA_PRESETS } from '../../config/cameraPresets';
import type { ExperienceState } from '../../hooks/useExperienceState';

interface CameraControllerProps {
  activeService: ServiceConfig | null;
  experienceState: ExperienceState;
  isRotationPaused: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  resetCounter: number;
  onManualDragStart: () => void;
  onManualDragEnd: () => void;
  onTransitionComplete: () => void;
  onAzimuthChange: (deg: number) => void;
}

export function CameraController({
  activeService,
  experienceState,
  isRotationPaused,
  isMobile,
  reducedMotion,
  resetCounter,
  onManualDragStart,
  onManualDragEnd,
  onTransitionComplete,
  onAzimuthChange,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, gl } = useThree();

  // OrbitControls sets touch-action: none by default; restore pan-y on mobile so vertical swipes scroll effortlessly
  useEffect(() => {
    if (isMobile) {
      gl.domElement.style.touchAction = 'pan-y';
    } else {
      gl.domElement.style.touchAction = 'none';
    }
  }, [isMobile, gl]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const lastReportedDegRef = useRef<number>(45);
  const isAnimatingRef = useRef<boolean>(false);
  const hasMountedRef = useRef<boolean>(false);
  const prevResetCounterRef = useRef<number>(resetCounter);

  // Smoothly animate camera in spherical coordinates around target so it never clips through the vehicle
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const overview =
      OVERVIEW_CAMERA_PRESETS.automotive[isMobile ? 'mobile' : 'desktop'];

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      camera.position.set(...overview.position);
      controls.target.set(...overview.target);
      const perspCam = camera as THREE.PerspectiveCamera;
      perspCam.fov = overview.fov;
      perspCam.updateProjectionMatrix();
      controls.update();
      return;
    }

    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }

    const isExplicitReset = prevResetCounterRef.current !== resetCounter;
    prevResetCounterRef.current = resetCounter;

    // Current spherical coordinates relative to current target
    const startOffset = new THREE.Vector3().subVectors(
      camera.position,
      controls.target
    );
    const startSph = new THREE.Spherical().setFromVector3(startOffset);

    let destTargetVec: THREE.Vector3;
    let destSph: THREE.Spherical;
    let destFov: number;

    if (activeService) {
      const destPos = isMobile
        ? [
            activeService.camera.position[0] * 1.18,
            activeService.camera.position[1] * 1.12,
            activeService.camera.position[2] * 1.18,
          ]
        : activeService.camera.position;
      destTargetVec = new THREE.Vector3(...activeService.camera.target);
      const destOffset = new THREE.Vector3(...destPos).sub(destTargetVec);
      destSph = new THREE.Spherical().setFromVector3(destOffset);
      destFov = activeService.camera.fov;
    } else {
      destTargetVec = new THREE.Vector3(...overview.target);
      const overviewOffset = new THREE.Vector3(...overview.position).sub(
        destTargetVec
      );
      destSph = new THREE.Spherical().setFromVector3(overviewOffset);
      destFov = overview.fov;

      // When dismissing a service (e.g. rear Cast Wrapping), pull back smoothly at the current azimuth
      // instead of whipping around to the front of the car
      if (!isExplicitReset) {
        destSph.theta = startSph.theta;
      }
    }

    // Shortest angular delta for theta so camera never spins the long way around
    let deltaTheta = destSph.theta - startSph.theta;
    while (deltaTheta > Math.PI) deltaTheta -= Math.PI * 2;
    while (deltaTheta < -Math.PI) deltaTheta += Math.PI * 2;

    const perspCam = camera as THREE.PerspectiveCamera;
    const stateObj = {
      radius: startSph.radius,
      phi: startSph.phi,
      theta: startSph.theta,
      tx: controls.target.x,
      ty: controls.target.y,
      tz: controls.target.z,
      fov: perspCam.fov,
    };

    const duration = reducedMotion ? 0.15 : activeService ? 1.25 : 1.05;
    isAnimatingRef.current = true;

    const tempSph = new THREE.Spherical();
    const tempOffset = new THREE.Vector3();

    tweenRef.current = gsap.to(stateObj, {
      radius: destSph.radius,
      phi: destSph.phi,
      theta: startSph.theta + deltaTheta,
      tx: destTargetVec.x,
      ty: destTargetVec.y,
      tz: destTargetVec.z,
      fov: destFov,
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        controls.target.set(stateObj.tx, stateObj.ty, stateObj.tz);
        tempSph.set(stateObj.radius, stateObj.phi, stateObj.theta);
        tempOffset.setFromSpherical(tempSph);
        camera.position.copy(controls.target).add(tempOffset);
        if (Math.abs(perspCam.fov - stateObj.fov) > 0.01) {
          perspCam.fov = stateObj.fov;
          perspCam.updateProjectionMatrix();
        }
        controls.update();
      },
      onComplete: () => {
        isAnimatingRef.current = false;
        onTransitionComplete();
      },
    });

    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [
    activeService,
    isMobile,
    reducedMotion,
    resetCounter,
    camera,
    onTransitionComplete,
  ]);

  // Drive azimuth readout & smooth idle orbit directly in the frame loop
  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const canAutoRotate =
      experienceState === 'IDLE' &&
      !activeService &&
      !isRotationPaused &&
      !isAnimatingRef.current;

    if (canAutoRotate) {
      const clampedDelta = Math.min(delta, 0.05);
      // ~1 full revolution every ~90 seconds
      const angle = clampedDelta * 0.07;
      const offsetX = camera.position.x - controls.target.x;
      const offsetZ = camera.position.z - controls.target.z;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      camera.position.x = controls.target.x + (offsetX * cos - offsetZ * sin);
      camera.position.z = controls.target.z + (offsetX * sin + offsetZ * cos);
      controls.update();
    }

    const dx = camera.position.x - controls.target.x;
    const dz = camera.position.z - controls.target.z;
    let deg = Math.round((Math.atan2(dx, -dz) * 180) / Math.PI);
    if (deg < 0) deg += 360;
    if (Math.abs(deg - lastReportedDegRef.current) >= 1) {
      lastReportedDegRef.current = deg;
      onAzimuthChange(deg);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      enablePan={false}
      enableZoom={false}
      minDistance={1.45}
      maxDistance={7.6}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.06}
      rotateSpeed={0.62}
      zoomSpeed={0.7}
      onStart={() => {
        if (tweenRef.current) {
          tweenRef.current.kill();
          isAnimatingRef.current = false;
        }
        onManualDragStart();
      }}
      onEnd={onManualDragEnd}
    />
  );
}
