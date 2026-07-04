'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function ExteriorSection() {
  return (
    <section
      data-section="exterior"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="ml-auto max-w-md text-right md:max-w-lg"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Exterior Design
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Cape York Green
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-silver">
          Bold XM proportions meet Cape York Green Metallic — a finish that shifts from deep
          emerald to liquid gold under showroom light. Red accents and gold trim define every
          angle of BMW&apos;s most expressive M model.
        </motion.p>
      </motion.div>
    </section>
  )
}
