import { Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Panel } from '../ui/Panel'

// Shared 3D wrapper keeps lighting and controls consistent across the app.
export function SceneShell({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <Panel className="h-[320px] p-0 md:h-[380px]" contentClassName="h-full">
      <Suspense fallback={fallback ?? <div className="flex h-full items-center justify-center text-slate-400">Loading scene...</div>}>
        <Canvas className="h-full w-full" camera={{ position: [0, 6, 10], fov: 48 }}>
          <color attach="background" args={['#050816']} />
          <ambientLight intensity={0.7} />
          <directionalLight position={[6, 10, 4]} intensity={1.2} color="#7dd3fc" />
          <pointLight position={[-4, 6, -2]} intensity={12} distance={16} color="#a855f7" />
          <gridHelper args={[20, 20, '#164e63', '#0f172a']} position={[0, -2, 0]} />
          {children}
          <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.2} minDistance={6} maxDistance={16} />
        </Canvas>
      </Suspense>
    </Panel>
  )
}
