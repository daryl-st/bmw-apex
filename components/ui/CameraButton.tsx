'use client'

import type { GalleryPreset } from '@/lib/constants'

interface CameraButtonProps {
  preset: GalleryPreset
  label: string
  active: boolean
  onClick: (preset: GalleryPreset) => void
}

export function CameraButton({ preset, label, active, onClick }: CameraButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(preset)}
      className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.15em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bmw-blue ${
        active
          ? 'border-bmw-blue bg-bmw-blue/20 text-white'
          : 'border-white/20 text-silver hover:border-white/40 hover:text-white'
      }`}
      aria-pressed={active}
    >
      {label}
    </button>
  )
}
