'use client'

import { motion } from 'framer-motion'
import { ENGINEERING_CALLOUTS } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { useAppStore } from '@/store/useAppStore'

export function EngineeringSection() {
  const setWireframeMode = useAppStore((s) => s.setWireframeMode)
  const wireframeMode = useAppStore((s) => s.wireframeMode)

  return (
    <section
      data-section="engineering"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        onViewportEnter={() => setWireframeMode(true)}
        onViewportLeave={() => setWireframeMode(false)}
        className="w-full max-w-xl"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Engineering
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Built Beyond Limits
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-8 space-y-6">
          {ENGINEERING_CALLOUTS.map((callout, i) => (
            <motion.div
              key={callout.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="border-l-2 border-bmw-blue pl-4"
            >
              <h3 className="font-display text-lg text-white">{callout.title}</h3>
              <p className="mt-1 text-sm text-silver">{callout.description}</p>
            </motion.div>
          ))}
        </motion.div>
        {wireframeMode && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-xs uppercase tracking-[0.2em] text-bmw-blue/70"
          >
            Wireframe overlay active
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
