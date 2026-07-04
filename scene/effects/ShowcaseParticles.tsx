'use client'

import { Sparkles } from '@react-three/drei'
import { isShowcaseSection } from '@/lib/sections'
import { useAppStore } from '@/store/useAppStore'

export function ShowcaseParticles() {
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const visible = isShowcaseSection(scrollProgress)

  if (!visible) return null

  return (
    <Sparkles
      count={80}
      scale={[14, 6, 14]}
      size={3}
      speed={0.2}
      opacity={0.5}
      color="#ffffff"
      position={[0, 1.5, 0]}
    />
  )
}
