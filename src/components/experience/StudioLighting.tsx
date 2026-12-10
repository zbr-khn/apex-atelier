import { Environment, Lightformer } from '@react-three/drei';

interface StudioLightingProps {
  envResolution: number;
}

export function StudioLighting({ envResolution }: StudioLightingProps) {
  return (
    <>
      <color attach="background" args={['#08090B']} />
      <fog attach="fog" args={['#08090B', 10, 24]} />

      {/* Restrained base ambient */}
      <ambientLight intensity={0.22} color="#e8eaef" />

      {/* Primary overhead studio softbox key light */}
      <directionalLight
        position={[2.5, 6.5, -2.5]}
        intensity={1.35}
        color="#f7f5f0"
      />

      {/* Subtle rear-left rim light separating dark silhouette from obsidian background */}
      <spotLight
        position={[-4.2, 2.8, 4.4]}
        angle={0.55}
        penumbra={0.9}
        intensity={14}
        distance={14}
        color="#d8c39a"
      />

      {/* Soft side contour fill */}
      <spotLight
        position={[4.8, 1.8, 1.2]}
        angle={0.6}
        penumbra={1}
        intensity={8}
        distance={14}
        color="#cfd7e6"
      />

      {/* Procedural Automotive Photography Studio HDRI */}
      <Environment resolution={envResolution} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Overhead primary rectangular softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#ffffff"
            position={[0, 5.2, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[9.5, 2.8, 1]}
          />

          {/* Longitudinal studio light strips for crisp body-line reflections */}
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#f5f2eb"
            position={[-4.5, 2.6, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[11, 0.28, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#f5f2eb"
            position={[4.5, 2.6, 0]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[11, 0.28, 1]}
          />

          {/* Warm champagne accent strip */}
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#d8bc8a"
            position={[0, 1.8, -5.8]}
            scale={[6.5, 0.4, 1]}
          />

          {/* Rear rim lightformer */}
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#e2e6ee"
            position={[0, 2.4, 6.2]}
            scale={[7, 0.6, 1]}
          />

          {/* Ground bounce */}
          <Lightformer
            form="ring"
            intensity={0.35}
            color="#1c1f26"
            position={[0, -2, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[10, 10, 1]}
          />
        </group>
      </Environment>
    </>
  );
}
