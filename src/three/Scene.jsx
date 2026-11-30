import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Rig from './Rig.jsx'
import Lights from './Lights.jsx'
import ChairModel from './ChairModel.jsx'

export default function Scene({ active, ...props }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
      <Canvas
        shadows
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.9, 6], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      >
        <Suspense fallback={null}>
          <Lights />
          <Rig>
            <ChairModel {...props} />
          </Rig>
        </Suspense>
      </Canvas>
    </div>
  )
}
