'use client'

import { Sparkles } from '@react-three/drei'
import { useAppStore } from '@/store/useAppStore'

export function TechParticles() {
  const activeSection = useAppStore((s) => s.activeSection)
  const visible = activeSection === 'technology'

  if (!visible) return null

  return (
    <Sparkles
      count={40}
      scale={[8, 4, 8]}
      size={2}
      speed={0.3}
      opacity={0.35}
      color="#1c69d4"
      position={[0, 2, 0]}
    />
  )
}
