'use client'

import { motion } from 'framer-motion'
import { METRICS } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { MetricCounter } from '@/components/ui/MetricCounter'

export function PerformanceSection() {
  return (
    <section
      data-section="performance"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="w-full"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Performance
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Pure Velocity
        </motion.h2>
        <motion.div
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
        </motion.div>
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-bmw-blue/5 to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
