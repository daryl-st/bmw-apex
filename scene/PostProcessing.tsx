'use client'

import { Bloom } from '@react-three/postprocessing'
import { EffectComposer } from '@react-three/postprocessing'

export function PostProcessing() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.45}
        luminanceThreshold={0.75}
        luminanceSmoothing={0.85}
        mipmapBlur
      />
    </EffectComposer>
  )
}
