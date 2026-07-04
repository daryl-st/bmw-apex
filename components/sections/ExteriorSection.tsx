'use client'

import { m } from '@/lib/motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function ExteriorSection() {
  return (
    <section
      data-section="exterior"
      className="relative z-10 flex min-h-screen items-center px-6 md:px-12"
    >
      <m.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="ml-auto max-w-md text-right md:max-w-lg"
      >
        <m.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Exterior Design
        </m.p>
        <m.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Cape York Green
        </m.h2>
        <m.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-silver">
          Bold XM proportions meet Cape York Green Metallic — a finish that shifts from deep
          emerald to liquid gold under showroom light. Red accents and gold trim define every
          angle of BMW&apos;s most expressive M model.
        </m.p>
      </m.div>
    </section>
  )
}
