export function StudioFloor() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.002, 0]}
      receiveShadow
    >
      <circleGeometry args={[18, 64]} />
      <meshStandardMaterial
        color="#090a0d"
        roughness={0.78}
        metalness={0.22}
        envMapIntensity={0.45}
      />
    </mesh>
  );
}
