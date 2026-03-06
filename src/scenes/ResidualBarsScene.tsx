import { RoundedBox, Text } from '@react-three/drei'
import type { DataPoint } from '../types'

export function ResidualBarsScene({
  points,
  values,
  mode = 'regular',
}: {
  points: DataPoint[]
  values: number[]
  mode?: 'regular' | 'absolute' | 'squared'
}) {
  return (
    <group>
      {points.map((point, index) => {
        const raw = values[index]
        const height = Math.max(Math.abs(raw), mode === 'squared' ? 0.45 : 0.25)
        const y = mode === 'regular' ? raw / 2 : height / 2
        const color = mode === 'squared' ? '#c084fc' : raw >= 0 ? '#34d399' : '#fb7185'

        return (
          <group key={point.id} position={[point.x * 1.2 - 4.2, y - 1.7, 0]}>
            <RoundedBox args={[0.55, height, 0.55]} radius={0.08}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} />
            </RoundedBox>
            <Text position={[0, height / 2 + 0.35, 0]} fontSize={0.18} color="#e2e8f0">
              {point.id}
            </Text>
          </group>
        )
      })}
    </group>
  )
}
