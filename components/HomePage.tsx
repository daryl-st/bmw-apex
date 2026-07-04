'use client'

import dynamic from 'next/dynamic'
import { Navbar } from '@/components/layout/Navbar'
import { SectionIndicators } from '@/components/layout/SectionIndicators'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { ExteriorSection } from '@/components/sections/ExteriorSection'
import { PerformanceSection } from '@/components/sections/PerformanceSection'
import { InteriorSection } from '@/components/sections/InteriorSection'
import { TechnologySection } from '@/components/sections/TechnologySection'
import { EngineeringSection } from '@/components/sections/EngineeringSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { ShowcaseSection } from '@/components/sections/ShowcaseSection'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { usePrefersReducedMotion, useIsLowEndDevice } from '@/hooks/useMediaQuery'
import { useAppStore } from '@/store/useAppStore'
import { useEffect } from 'react'

const SceneCanvas = dynamic(() => import('@/scene/Canvas').then((m) => m.SceneCanvas), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#050505]">
      <p className="text-xs uppercase tracking-[0.3em] text-silver">Loading experience...</p>
    </div>
  ),
})

function AppEffects() {
  useScrollProgress()
  const reducedMotion = usePrefersReducedMotion()
  const isLowEnd = useIsLowEndDevice()
  const setReducedMotion = useAppStore((s) => s.setReducedMotion)
  const setIsLowEnd = useAppStore((s) => s.setIsLowEnd)

  useEffect(() => {
    setReducedMotion(reducedMotion)
    setIsLowEnd(isLowEnd)
  }, [reducedMotion, isLowEnd, setReducedMotion, setIsLowEnd])

  return null
}

export function HomePage() {
  return (
    <>
      <AppEffects />
      <SceneCanvas />
      <Navbar />
      <SectionIndicators />
      <main className="relative z-10">
        <HeroSection />
        <ExteriorSection />
        <PerformanceSection />
        <InteriorSection />
        <TechnologySection />
        <EngineeringSection />
        <GallerySection />
        <ShowcaseSection />
        <Footer />
      </main>
    </>
  )
}
