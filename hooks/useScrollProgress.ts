'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { getSectionByProgress } from '@/lib/sections'
import { useAppStore } from '@/store/useAppStore'

export function useScrollProgress() {
  const setScrollProgress = useAppStore((s) => s.setScrollProgress)
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const activeSection = useAppStore((s) => s.activeSection)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    const onScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      const progress = limit > 0 ? scroll / limit : 0
      const section = getSectionByProgress(progress)
      setScrollProgress(progress, section.id)
    }

    lenis.on('scroll', onScroll)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [setScrollProgress])

  return { scrollProgress, activeSection }
}

export function scrollToSection(sectionId: string) {
  const el = document.querySelector(`[data-section="${sectionId}"]`)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
