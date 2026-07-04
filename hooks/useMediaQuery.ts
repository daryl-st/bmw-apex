'use client'

import { useEffect, useState } from 'react'

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useIsMobile() {
  return useMediaQuery('(max-width: 768px)')
}

export function useIsLowEndDevice() {
  const isMobile = useIsMobile()
  const [isLowEnd, setIsLowEnd] = useState(false)

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 4
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsLowEnd(isMobile || prefersReduced || cores <= 4 || memory <= 4)
  }, [isMobile])

  return isLowEnd
}
