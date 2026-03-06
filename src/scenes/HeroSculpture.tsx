import { Float, MeshDistortMaterial } from '@react-three/drei'

export function HeroSculpture() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[2.4, 1]} />
          <MeshDistortMaterial color="#67e8f9" roughness={0.1} metalness={0.7} distort={0.35} speed={2} />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <torusGeometry args={[3.4, 0.06, 20, 100]} />
        <meshStandardMaterial color="#a855f7" emissive="#7c3aed" emissiveIntensity={1.4} />
      </mesh>
    </group>
  )
}
