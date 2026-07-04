'use client'

import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader, Preload } from '@react-three/drei'
import { Lighting } from './Lighting'
import { ShowroomEnvironment } from './Environment'
import { CameraRig } from './CameraRig'
import { Car } from './Car'
import { PostProcessing } from './PostProcessing'
import { ShowcaseParticles } from './effects/ShowcaseParticles'
import { TechParticles } from './effects/TechParticles'
import { useAppStore } from '@/store/useAppStore'

function SceneContent() {
  const isLowEnd = useAppStore((s) => s.isLowEnd)

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 12, 28]} />
      <Lighting />
      <ShowroomEnvironment />
      <CameraRig />
      <Car />
      <TechParticles />
      <ShowcaseParticles />
      {!isLowEnd && <PostProcessing />}
      <Preload all />
    </>
  )
}

export function SceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [5, 2.2, 6], fov: 45, near: 0.1, far: 100 }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
      <Loader
        containerStyles={{ background: '#050505' }}
        innerStyles={{ background: '#1c69d4', width: 200 }}
        barStyles={{ background: '#1c69d4' }}
        dataStyles={{ color: '#ffffff', fontFamily: 'var(--font-body)' }}
      />
    </div>
  )
}
