'use client'

import { motion } from 'framer-motion'
import { TECH_FEATURES } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { GlassCard } from '@/components/ui/GlassCard'

export function TechnologySection() {
  return (
    <section
      data-section="technology"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="ml-auto w-full max-w-lg"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Intelligent Technology
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Connected Intelligence
        </motion.h2>
        <div className="relative mt-8 space-y-4">
          {TECH_FEATURES.map((feature, i) => (
            <GlassCard key={feature.title} delay={i * 0.1}>
              <h3 className="font-display text-lg text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver">{feature.description}</p>
            </GlassCard>
          ))}
          <div
            className="pointer-events-none absolute -left-8 top-1/2 h-px w-8 bg-gradient-to-r from-transparent to-bmw-blue/50"
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </section>
  )
}
