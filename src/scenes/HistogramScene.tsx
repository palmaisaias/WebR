import { RoundedBox } from '@react-three/drei'

export function HistogramScene({ bins }: { bins: { count: number }[] }) {
  return (
    <group>
      {bins.map((bin, index) => (
        <group key={`bin-${index}`} position={[index * 1.1 - 3.8, -1.7, 0]}>
          <RoundedBox args={[0.8, Math.max(bin.count * 0.45, 0.12), 0.8]} radius={0.08} position={[0, Math.max(bin.count * 0.45, 0.12) / 2, 0]}>
            <meshStandardMaterial color="#60a5fa" emissive="#2563eb" emissiveIntensity={0.7} />
          </RoundedBox>
        </group>
      ))}
    </group>
  )
}
