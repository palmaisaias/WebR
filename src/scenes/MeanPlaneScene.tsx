import { Text } from '@react-three/drei'
import * as THREE from 'three'

export function MeanPlaneScene({ meanValue }: { meanValue: number }) {
  return (
    <group>
      <mesh position={[0, meanValue / 2 - 2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#67e8f9" transparent opacity={0.32} emissive="#0891b2" emissiveIntensity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <Text position={[0, meanValue / 2 + 1.8, 0]} fontSize={0.28} color="#f8fafc">
        Shared guess: {meanValue.toFixed(2)}
      </Text>
    </group>
  )
}
