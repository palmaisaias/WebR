import { Html } from '@react-three/drei'

export function NormalScene({ marker }: { marker: number }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[marker, -0.2, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#f472b6" emissive="#ec4899" emissiveIntensity={1.8} />
      </mesh>
      <Html position={[0, 1.8, 0]} center>
        <div className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-xs text-slate-200">
          Move the marker to see how unusual a value feels.
        </div>
      </Html>
    </group>
  )
}
