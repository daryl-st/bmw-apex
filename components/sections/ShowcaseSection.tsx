'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function ShowcaseSection() {
  return (
    <section
      data-section="showcase"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
      >
        <motion.h2
          variants={fadeUp}
          className="font-display text-6xl font-light tracking-tight text-white md:text-8xl lg:text-9xl"
        >
          BMW XM
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-6 font-display text-2xl font-light text-bmw-blue md:text-3xl"
        >
          The Future of M.
        </motion.p>
        <motion.p variants={fadeUp} className="mx-auto mt-8 max-w-md text-sm text-silver">
          The first standalone M car since the M1. A plug-in hybrid SUV that redefines what
          performance luxury means in the modern era.
        </motion.p>
      </motion.div>
    </section>
  )
}
