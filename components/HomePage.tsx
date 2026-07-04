'use client'

import dynamic from 'next/dynamic'
import { LazyMotion, domAnimation } from '@/lib/motion'
import { Navbar } from '@/components/layout/Navbar'
import { SectionIndicators } from '@/components/layout/SectionIndicators'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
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

const ExteriorSection = dynamic(() =>
  import('@/components/sections/ExteriorSection').then((m) => m.ExteriorSection),
)
const PerformanceSection = dynamic(() =>
  import('@/components/sections/PerformanceSection').then((m) => m.PerformanceSection),
)
const InteriorSection = dynamic(() =>
  import('@/components/sections/InteriorSection').then((m) => m.InteriorSection),
)
const TechnologySection = dynamic(() =>
  import('@/components/sections/TechnologySection').then((m) => m.TechnologySection),
)
const EngineeringSection = dynamic(() =>
  import('@/components/sections/EngineeringSection').then((m) => m.EngineeringSection),
)
const GallerySection = dynamic(() =>
  import('@/components/sections/GallerySection').then((m) => m.GallerySection),
)
const ShowcaseSection = dynamic(() =>
  import('@/components/sections/ShowcaseSection').then((m) => m.ShowcaseSection),
)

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
    <LazyMotion features={domAnimation} strict>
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
    </LazyMotion>
  )
}
