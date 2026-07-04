'use client'

import { useAppStore } from '@/store/useAppStore'

export function Lighting() {
  const isNightMode = useAppStore((s) => s.isNightMode)
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const energetic = scrollProgress >= 0.25 && scrollProgress < 0.375

  const ambientIntensity = isNightMode ? 0.15 : energetic ? 0.35 : 0.25
  const spotIntensity = isNightMode ? 1.2 : energetic ? 2.4 : 1.8

  return (
    <>
      <ambientLight intensity={ambientIntensity} color="#ffffff" />
      <spotLight
        position={[8, 10, 6]}
        angle={0.35}
        penumbra={0.8}
        intensity={spotIntensity}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        position={[-6, 8, -4]}
        angle={0.4}
        penumbra={1}
        intensity={spotIntensity * 0.6}
        color="#1c69d4"
      />
      <spotLight
        position={[0, 4, -8]}
        angle={0.5}
        penumbra={1}
        intensity={energetic ? 1.5 : 0.8}
        color={energetic ? '#1c69d4' : '#a8a8a8'}
      />
      <pointLight position={[0, 2, 4]} intensity={0.4} color="#1c69d4" />
    </>
  )
}
