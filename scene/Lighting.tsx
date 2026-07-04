'use client'

import { useAppStore } from '@/store/useAppStore'

export function Lighting() {
  const isNightMode = useAppStore((s) => s.isNightMode)
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const energetic = scrollProgress >= 0.25 && scrollProgress < 0.375

  const ambientIntensity = isNightMode ? 0.25 : energetic ? 0.55 : 0.45
  const spotIntensity = isNightMode ? 1.6 : energetic ? 3.2 : 2.8

  return (
    <>
      <ambientLight intensity={ambientIntensity} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#1a1a2e', 0.35]} />
      <spotLight
        position={[8, 10, 6]}
        angle={0.35}
        penumbra={0.8}
        intensity={spotIntensity}
        color="#ffffff"
        castShadow={false}
      />
      <spotLight
        position={[-6, 8, -4]}
        angle={0.4}
        penumbra={1}
        intensity={spotIntensity * 0.57}
        color="#1c69d4"
      />
      <spotLight
        position={[0, 4, -8]}
        angle={0.5}
        penumbra={1}
        intensity={energetic ? 2.0 : 1.2}
        color={energetic ? '#1c69d4' : '#a8a8a8'}
      />
      <pointLight position={[0, 2, 4]} intensity={0.8} color="#1c69d4" />
    </>
  )
}
