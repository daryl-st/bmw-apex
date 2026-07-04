import type { GalleryPreset } from './constants'
import { CAR_LOOK_AT } from '@/models/carConfig'

export type SectionId =
  | 'hero'
  | 'exterior'
  | 'performance'
  | 'interior'
  | 'technology'
  | 'engineering'
  | 'gallery'
  | 'showcase'
  | 'footer'

export interface CameraKeyframe {
  position: [number, number, number]
  lookAt: [number, number, number]
  fov: number
}

export interface SectionConfig {
  id: SectionId
  label: string
  progressStart: number
  progressEnd: number
  camera: CameraKeyframe
  carRotation?: number
  allowOrbit?: boolean
  energetic?: boolean
}

const LOOK = CAR_LOOK_AT
const LOOK_INTERIOR: [number, number, number] = [0, 1.15, 0]

export const SECTIONS: SectionConfig[] = [
  {
    id: 'hero',
    label: 'Hero',
    progressStart: 0,
    progressEnd: 0.125,
    camera: { position: [5.5, 2.2, 6.5], lookAt: LOOK, fov: 45 },
    allowOrbit: true,
  },
  {
    id: 'exterior',
    label: 'Exterior',
    progressStart: 0.125,
    progressEnd: 0.25,
    camera: { position: [4, 1.3, 5], lookAt: LOOK, fov: 42 },
    carRotation: 0.35,
  },
  {
    id: 'performance',
    label: 'Performance',
    progressStart: 0.25,
    progressEnd: 0.375,
    camera: { position: [-4.5, 1.9, -3.5], lookAt: LOOK, fov: 44 },
    energetic: true,
  },
  {
    id: 'interior',
    label: 'Interior',
    progressStart: 0.375,
    progressEnd: 0.5,
    camera: { position: [0.6, 1.5, 7], lookAt: LOOK_INTERIOR, fov: 40 },
    allowOrbit: true,
  },
  {
    id: 'technology',
    label: 'Technology',
    progressStart: 0.5,
    progressEnd: 0.625,
    camera: { position: [4.5, 2.4, 2.5], lookAt: [0, 1.2, 0], fov: 46 },
  },
  {
    id: 'engineering',
    label: 'Engineering',
    progressStart: 0.625,
    progressEnd: 0.75,
    camera: { position: [-3.5, 2, 4.5], lookAt: LOOK, fov: 43 },
  },
  {
    id: 'gallery',
    label: 'Gallery',
    progressStart: 0.75,
    progressEnd: 0.875,
    camera: { position: [6.5, 2, 0.5], lookAt: LOOK, fov: 42 },
  },
  {
    id: 'showcase',
    label: 'Showcase',
    progressStart: 0.875,
    progressEnd: 0.95,
    camera: { position: [7.5, 2.5, 0], lookAt: LOOK, fov: 48 },
  },
  {
    id: 'footer',
    label: 'Footer',
    progressStart: 0.95,
    progressEnd: 1,
    camera: { position: [7.5, 2.5, 0], lookAt: LOOK, fov: 48 },
  },
]

export const GALLERY_CAMERA_PRESETS: Record<GalleryPreset, CameraKeyframe> = {
  front: { position: [0, 1.2, 6.5], lookAt: LOOK, fov: 42 },
  side: { position: [7, 1.5, 0], lookAt: LOOK, fov: 40 },
  rear: { position: [0, 1.4, -6.5], lookAt: LOOK, fov: 42 },
  top: { position: [0, 8, 0.1], lookAt: LOOK, fov: 45 },
}

export function getSectionByProgress(progress: number): SectionConfig {
  const clamped = Math.min(0.9999, Math.max(0, progress))
  return (
    SECTIONS.find((s) => clamped >= s.progressStart && clamped < s.progressEnd) ??
    SECTIONS[SECTIONS.length - 1]
  )
}

export function getSectionProgress(progress: number, section: SectionConfig) {
  const range = section.progressEnd - section.progressStart
  if (range <= 0) return 0
  return Math.min(1, Math.max(0, (progress - section.progressStart) / range))
}

export function interpolateCamera(progress: number): CameraKeyframe {
  const section = getSectionByProgress(progress)
  const sectionIndex = SECTIONS.indexOf(section)
  const nextSection = SECTIONS[Math.min(sectionIndex + 1, SECTIONS.length - 1)]
  const localT = getSectionProgress(progress, section)
  const eased = localT * localT * (3 - 2 * localT)

  const lerpTuple = (a: [number, number, number], b: [number, number, number], t: number) =>
    [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as [
      number,
      number,
      number,
    ]

  return {
    position: lerpTuple(section.camera.position, nextSection.camera.position, eased),
    lookAt: lerpTuple(section.camera.lookAt, nextSection.camera.lookAt, eased),
    fov: section.camera.fov + (nextSection.camera.fov - section.camera.fov) * eased,
  }
}

export function getCarRotation(progress: number): number {
  const section = getSectionByProgress(progress)
  const base = section.carRotation ?? 0
  const localT = getSectionProgress(progress, section)
  return base + localT * 0.15
}

export function isOrbitAllowed(progress: number): boolean {
  return getSectionByProgress(progress).allowOrbit ?? false
}

export function isEnergeticSection(progress: number): boolean {
  return getSectionByProgress(progress).energetic ?? false
}

export function isShowcaseSection(progress: number): boolean {
  const section = getSectionByProgress(progress)
  return section.id === 'showcase' || section.id === 'footer'
}

export function isEngineeringSection(progress: number): boolean {
  return getSectionByProgress(progress).id === 'engineering'
}
