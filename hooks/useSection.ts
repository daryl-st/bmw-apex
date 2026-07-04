'use client'

import { useAppStore } from '@/store/useAppStore'

export function useSection() {
  const activeSection = useAppStore((s) => s.activeSection)
  const scrollProgress = useAppStore((s) => s.scrollProgress)

  return { activeSection, scrollProgress }
}
