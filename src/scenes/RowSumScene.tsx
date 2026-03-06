import { RoundedBox } from '@react-three/drei'

export function RowSumScene({ sums }: { sums: number[] }) {
  return (
    <group>
      {sums.map((sum, index) => (
        <group key={`sum-${index}`} position={[index * 2.4 - 2.4, -1.7, 0]}>
          {Array.from({ length: Math.max(Math.round(sum), 1) }, (_, blockIndex) => (
            <RoundedBox key={blockIndex} args={[0.9, 0.32, 0.9]} radius={0.06} position={[0, blockIndex * 0.34 + 0.16, 0]}>
              <meshStandardMaterial color={index % 2 === 0 ? '#67e8f9' : '#a855f7'} emissive={index % 2 === 0 ? '#0891b2' : '#7c3aed'} emissiveIntensity={0.7} />
            </RoundedBox>
          ))}
        </group>
      ))}
    </group>
  )
}
