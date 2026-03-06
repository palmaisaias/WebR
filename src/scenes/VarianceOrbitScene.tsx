export function VarianceOrbitScene({ values, meanValue }: { values: number[]; meanValue: number }) {
  return (
    <group>
      <mesh position={[0, meanValue / 2 - 2.4, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 6, 24]} />
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1} />
      </mesh>
      {values.map((value, index) => {
        const angle = (index / values.length) * Math.PI * 2
        const radius = Math.abs(value - meanValue) + 0.6
        return (
          <mesh
            key={`${value}-${index}`}
            position={[Math.cos(angle) * radius, value / 2 - 2.4, Math.sin(angle) * radius]}
          >
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color="#a855f7" emissive="#7c3aed" emissiveIntensity={1.2} />
          </mesh>
        )
      })}
    </group>
  )
}
