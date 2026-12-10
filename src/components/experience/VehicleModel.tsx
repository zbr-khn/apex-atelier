import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import { WRAP_SWATCHES } from '../../config/vehicleAssets';

interface VehicleModelProps {
  selectedWrapId: string;
  activeServiceId: string | null;
  onLoaded?: () => void;
}

export function VehicleModel({
  selectedWrapId,
  activeServiceId,
  onLoaded,
}: VehicleModelProps) {
  const { scene } = useGLTF('/models/ferrari.glb', '/draco/');
  const aoTexture = useTexture('/models/ferrari_ao.png');

  const bodyMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#101319'),
        metalness: 0.45,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.45,
      }),
    []
  );

  const targetColorRef = useRef(new THREE.Color('#101319'));
  const targetRoughnessRef = useRef(0.14);
  const targetMetalnessRef = useRef(0.45);
  const targetClearcoatRef = useRef(1.0);
  const targetClearcoatRoughnessRef = useRef(0.04);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#090c12'),
      metalness: 0.15,
      roughness: 0.06,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.6,
    });

    const detailsMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#181a1f'),
      metalness: 0.72,
      roughness: 0.35,
      envMapIntensity: 1.1,
    });

    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow = true;
      child.receiveShadow = true;

      const matName = Array.isArray(child.material)
        ? child.material[0]?.name || ''
        : child.material?.name || '';
      const lowerMat = matName.toLowerCase();
      const lowerName = child.name.toLowerCase();
      const parentName = child.parent?.name.toLowerCase() ?? '';

      if (
        lowerMat === 'body_color' ||
        lowerMat.includes('body') ||
        lowerName === 'body' ||
        parentName === 'body'
      ) {
        child.material = bodyMat;
      } else if (lowerMat.includes('glass') || lowerName.includes('glass')) {
        child.material = glassMat;
      } else if (
        lowerMat.includes('carbon') ||
        lowerName.includes('carbon')
      ) {
        child.material = detailsMat;
      } else if (child.material instanceof THREE.MeshStandardMaterial) {
        child.material.envMapIntensity = 1.25;
      }
    });

    // Normalize bounding box: center X/Z, sit flush on Y=0
    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    box.getCenter(center);
    clone.position.x -= center.x;
    clone.position.z -= center.z;
    clone.position.y -= box.min.y;

    return clone;
  }, [scene, bodyMat]);

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  // Update target paint properties based on selected wrap swatch or active service
  useEffect(() => {
    const swatch =
      WRAP_SWATCHES.find((w) => w.id === selectedWrapId) ?? WRAP_SWATCHES[0];

    targetColorRef.current.set(swatch.color);
    targetMetalnessRef.current = swatch.metalness;
    targetRoughnessRef.current = swatch.roughness;
    targetClearcoatRef.current = swatch.clearcoat;
    targetClearcoatRoughnessRef.current = swatch.clearcoatRoughness;

    if (
      activeServiceId === 'ceramic-coating' ||
      activeServiceId === 'paint-correction'
    ) {
      targetClearcoatRef.current = 1.0;
      targetClearcoatRoughnessRef.current = 0.02;
    }
  }, [selectedWrapId, activeServiceId]);

  useFrame((_, delta) => {
    const colorDiff =
      Math.abs(bodyMat.color.r - targetColorRef.current.r) +
      Math.abs(bodyMat.color.g - targetColorRef.current.g) +
      Math.abs(bodyMat.color.b - targetColorRef.current.b);
    const roughDiff = Math.abs(bodyMat.roughness - targetRoughnessRef.current);
    const metalDiff = Math.abs(bodyMat.metalness - targetMetalnessRef.current);
    const coatDiff = Math.abs(bodyMat.clearcoat - targetClearcoatRef.current);

    if (
      colorDiff < 0.001 &&
      roughDiff < 0.001 &&
      metalDiff < 0.001 &&
      coatDiff < 0.001
    ) {
      return;
    }

    const lerpSpeed = Math.min(1, delta * 7);
    bodyMat.color.lerp(targetColorRef.current, lerpSpeed);
    bodyMat.roughness = THREE.MathUtils.lerp(
      bodyMat.roughness,
      targetRoughnessRef.current,
      lerpSpeed
    );
    bodyMat.metalness = THREE.MathUtils.lerp(
      bodyMat.metalness,
      targetMetalnessRef.current,
      lerpSpeed
    );
    bodyMat.clearcoat = THREE.MathUtils.lerp(
      bodyMat.clearcoat,
      targetClearcoatRef.current,
      lerpSpeed
    );
    bodyMat.clearcoatRoughness = THREE.MathUtils.lerp(
      bodyMat.clearcoatRoughness,
      targetClearcoatRoughnessRef.current,
      lerpSpeed
    );
  });

  // Subtle physical water-beading droplets on the hood for Ceramic Coating
  const droplets = useMemo(() => {
    const pts: [number, number, number, number][] = [];
    for (let i = 0; i < 24; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const x = 0.08 + col * 0.065 + (row % 2) * 0.025;
      const z = -1.56 + row * 0.11 + (col % 2) * 0.02;
      const y = 0.775 - (z + 1.4) * 0.06;
      const r = 0.0055 + ((i * 7) % 5) * 0.0012;
      pts.push([x, y, z, r]);
    }
    return pts;
  }, []);

  return (
    <group name="automotive-vehicle-root">
      <primitive object={clonedScene} />

      {/* Ground contact AO shadow */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.002, 0]}
        renderOrder={1}
      >
        <planeGeometry args={[2.6, 5.2]} />
        <meshBasicMaterial
          map={aoTexture}
          transparent
          opacity={0.88}
          depthWrite={false}
          color="#000000"
        />
      </mesh>

      {/* Restrained physical water-beading visualization on hood for Service 01 */}
      {activeServiceId === 'ceramic-coating' && (
        <group>
          {droplets.map(([x, y, z, r], idx) => (
            <mesh key={idx} position={[x, y, z]} scale={[1, 0.62, 1]}>
              <sphereGeometry args={[r, 12, 10]} />
              <meshPhysicalMaterial
                color="#e8eef5"
                transmission={0.92}
                ior={1.333}
                roughness={0.02}
                metalness={0}
                thickness={0.02}
                envMapIntensity={2.0}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

useGLTF.preload('/models/ferrari.glb', '/draco/');
