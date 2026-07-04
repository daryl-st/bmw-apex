'use client'

import { m } from '@/lib/motion'
import { METRICS } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { MetricCounter } from '@/components/ui/MetricCounter'

export function PerformanceSection() {
  return (
    <section
      data-section="performance"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <m.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="w-full"
      >
        <m.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Performance
        </m.p>
        <m.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          M Hybrid V8
        </m.h2>
        <m.div
          variants={fadeUp}
          className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12"
        >
          {METRICS.map((metric) => (
            <MetricCounter
              key={metric.label}
              label={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              decimals={metric.decimals}
            />
          ))}
        </m.div>
      </m.div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-bmw-blue/5 to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
