'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface MetricCounterProps {
  label: string
  value: number
  suffix?: string
  decimals?: number
}

export function MetricCounter({ label, value, suffix = '', decimals = 0 }: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-20%' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 1800
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(value * eased)
      if (t < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isInView, value])

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-light tracking-tight text-white md:text-5xl">
        {display.toFixed(decimals)}
        <span className="text-bmw-blue">{suffix}</span>
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-silver">{label}</p>
    </div>
  )
}
