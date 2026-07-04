'use client'

import { motion } from 'framer-motion'
import { GALLERY_PRESETS } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { CameraButton } from '@/components/ui/CameraButton'
import { useAppStore } from '@/store/useAppStore'

const PRESET_LABELS: Record<(typeof GALLERY_PRESETS)[number], string> = {
  front: 'Front',
  side: 'Side',
  rear: 'Rear',
  top: 'Top',
}

export function GallerySection() {
  const galleryPreset = useAppStore((s) => s.galleryPreset)
  const setGalleryPreset = useAppStore((s) => s.setGalleryPreset)
  const isNightMode = useAppStore((s) => s.isNightMode)
  const toggleNightMode = useAppStore((s) => s.toggleNightMode)

  return (
    <section
      data-section="gallery"
      className="relative z-10 flex min-h-screen items-end px-6 pb-24 md:items-center md:px-12 md:pb-0"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
        className="w-full"
      >
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-bmw-blue">
          Gallery
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-white md:text-5xl"
        >
          Every Angle
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          {GALLERY_PRESETS.map((preset) => (
            <CameraButton
              key={preset}
              preset={preset}
              label={PRESET_LABELS[preset]}
              active={galleryPreset === preset}
              onClick={setGalleryPreset}
            />
          ))}
        </motion.div>
        <motion.button
          variants={fadeUp}
          type="button"
          onClick={toggleNightMode}
          className="mt-6 rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.15em] text-silver transition-all hover:border-white/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-bmw-blue"
          aria-pressed={isNightMode}
        >
          {isNightMode ? 'Day Mode' : 'Night Mode'}
        </motion.button>
      </motion.div>
    </section>
  )
}
