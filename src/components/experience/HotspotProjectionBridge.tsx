import { useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import type { ServiceConfig } from '../../config/services';

interface HotspotProjectionBridgeProps {
  services: ServiceConfig[];
  activeServiceId: string | null;
  hotspotRefs: MutableRefObject<Map<string, HTMLDivElement>>;
  onActiveScreenPos: (
    id: string,
    coords: { x: number; y: number; visible: boolean }
  ) => void;
}

export function HotspotProjectionBridge({
  services,
  activeServiceId,
  hotspotRefs,
  onActiveScreenPos,
}: HotspotProjectionBridgeProps) {
  const { camera, size } = useThree();
  const worldPos = useRef(new THREE.Vector3());
  const normalVec = useRef(new THREE.Vector3());
  const toCamVec = useRef(new THREE.Vector3());
  const projectedVec = useRef(new THREE.Vector3());
  const lastCache = useRef<Map<string, { x: number; y: number; op: string }>>(
    new Map()
  );

  useFrame(() => {
    const hasAnyActive = activeServiceId !== null;

    for (let i = 0; i < services.length; i++) {
      const service = services[i];
      const isActive = activeServiceId === service.id;

      worldPos.current.set(...service.anchorPosition);
      normalVec.current.set(...service.surfaceNormal).normalize();

      toCamVec.current.copy(camera.position).sub(worldPos.current).normalize();
      const dot = normalVec.current.dot(toCamVec.current);
      const threshold = isActive ? -0.35 : -0.05;
      const inFrontOfCamera =
        projectedVec.current.copy(worldPos.current).project(camera).z < 1;
      const isVisible = dot > threshold && inFrontOfCamera;

      const x = (projectedVec.current.x * 0.5 + 0.5) * size.width;
      const y = (-projectedVec.current.y * 0.5 + 0.5) * size.height;

      const el = hotspotRefs.current.get(service.id);
      if (el) {
        const targetOpacity = isVisible
          ? hasAnyActive && !isActive
            ? '0.28'
            : '1'
          : '0';
        const prev = lastCache.current.get(service.id);
        if (
          !prev ||
          Math.abs(prev.x - x) > 0.25 ||
          Math.abs(prev.y - y) > 0.25
        ) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
        if (!prev || prev.op !== targetOpacity) {
          el.style.opacity = targetOpacity;
          el.style.pointerEvents = isVisible ? 'auto' : 'none';
        }
        lastCache.current.set(service.id, { x, y, op: targetOpacity });
      }

      if (isActive) {
        onActiveScreenPos(service.id, { x, y, visible: isVisible });
      }
    }
  });

  return null;
}
