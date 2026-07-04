'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { Canvas } from '@react-three/fiber'
import { useAppStore } from '@/store/useAppStore'
import { SceneLoader } from '@/components/ui/SceneLoader'

const SceneContent = dynamic(() => import('./SceneContent').then((m) => m.SceneContent), {
  ssr: false,
})

export function SceneCanvas() {
  const isLowEnd = useAppStore((s) => s.isLowEnd)

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, isLowEnd ? 1 : 1.25]}
        gl={{
          antialias: !isLowEnd,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{ position: [5.5, 2.2, 6.5], fov: 45, near: 0.1, far: 80 }}
      >
        <Suspense fallback={null}>
          <SceneContent />
          <SceneLoader />
        </Suspense>
      </Canvas>
    </div>
  )
}
