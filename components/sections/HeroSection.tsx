'use client'

import { m } from '@/lib/motion'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { scrollToSection } from '@/hooks/useScrollProgress'

export function HeroSection() {
  return (
    <section
      data-section="hero"
      className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-24 md:px-12 md:pb-32"
    >
      <m.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-2xl"
      >
        <m.p
          variants={fadeUp}
          className="mb-4 text-xs uppercase tracking-[0.35em] text-bmw-blue"
        >
          2023 Model Year
        </m.p>
        <m.h1
          variants={fadeUp}
          className="font-display text-5xl font-light leading-none tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          BMW XM
        </m.h1>
        <m.p variants={fadeUp} className="mt-6 text-xl font-light text-silver md:text-2xl">
          Power. Unleashed.
        </m.p>
        <m.button
          variants={fadeUp}
          type="button"
          onClick={() => scrollToSection('exterior')}
          className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-white transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-bmw-blue"
        >
          Explore
          <span aria-hidden="true" className="text-bmw-blue">
            ↓
          </span>
        </m.button>
      </m.div>
    </section>
  )
}
