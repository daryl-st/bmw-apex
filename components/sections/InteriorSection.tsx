'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function InteriorSection() {
  return (
    <section
      data-section="interior"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="max-w-md md:max-w-lg"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Interior
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          The Cockpit of Tomorrow
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-silver">
          Step inside a sanctuary of ambient light and tactile precision. The steering wheel
          anchors a driver-focused cockpit where every control responds before you ask. Drag to
          inspect the details.
        </motion.p>
      </motion.div>
    </section>
  )
}
