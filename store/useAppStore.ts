import { create } from 'zustand'
import type { GalleryPreset } from '@/lib/constants'
import type { SectionId } from '@/lib/sections'

interface AppState {
  scrollProgress: number
  activeSection: SectionId
  galleryPreset: GalleryPreset | null
  galleryOverride: boolean
  isNightMode: boolean
  wireframeMode: boolean
  reducedMotion: boolean
  isLowEnd: boolean
  setScrollProgress: (progress: number, section: SectionId) => void
  setGalleryPreset: (preset: GalleryPreset | null) => void
  setGalleryOverride: (override: boolean) => void
  toggleNightMode: () => void
  setWireframeMode: (enabled: boolean) => void
  setReducedMotion: (enabled: boolean) => void
  setIsLowEnd: (enabled: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  scrollProgress: 0,
  activeSection: 'hero',
  galleryPreset: null,
  galleryOverride: false,
  isNightMode: false,
  wireframeMode: false,
  reducedMotion: false,
  isLowEnd: false,
  setScrollProgress: (scrollProgress, activeSection) =>
    set({ scrollProgress, activeSection, galleryOverride: false, galleryPreset: null }),
  setGalleryPreset: (galleryPreset) => set({ galleryPreset, galleryOverride: true }),
  setGalleryOverride: (galleryOverride) => set({ galleryOverride }),
  toggleNightMode: () => set((s) => ({ isNightMode: !s.isNightMode })),
  setWireframeMode: (wireframeMode) => set({ wireframeMode }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setIsLowEnd: (isLowEnd) => set({ isLowEnd }),
}))
