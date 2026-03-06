import { RoundedBox, Text } from '@react-three/drei'

export function TallyScene({ values }: { values: boolean[] }) {
  const trueCount = values.filter(Boolean).length
  return (
    <group>
      <RoundedBox args={[2.3, 1.5, 2.3]} radius={0.12} position={[-2.3, -1.2, 0]}>
        <meshStandardMaterial color="#083344" emissive="#06b6d4" emissiveIntensity={0.45} transparent opacity={0.45} />
      </RoundedBox>
      <RoundedBox args={[2.3, 1.5, 2.3]} radius={0.12} position={[2.3, -1.2, 0]}>
        <meshStandardMaterial color="#3f0d2c" emissive="#d946ef" emissiveIntensity={0.45} transparent opacity={0.45} />
      </RoundedBox>
      <Text position={[-2.3, 0.2, 0]} fontSize={0.3} color="#67e8f9">TRUE {trueCount}</Text>
      <Text position={[2.3, 0.2, 0]} fontSize={0.3} color="#f0abfc">FALSE {values.length - trueCount}</Text>
      {values.map((value, index) => {
        const row = Math.floor(index / 3)
        const column = index % 3
        return (
          <mesh key={`sphere-${index}`} position={[value ? -3 + column * 0.65 : 1.65 + column * 0.65, -0.6 + row * 0.52, 0]}>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color={value ? '#67e8f9' : '#f0abfc'} emissive={value ? '#0891b2' : '#c026d3'} emissiveIntensity={1.2} />
          </mesh>
        )
      })}
    </group>
  )
}
