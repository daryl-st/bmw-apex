'use client'

/**
 * Camera animation is driven inside scene/CameraRig.tsx via useFrame.
 * This module re-exports section helpers used by the camera rig.
 */
export {
  interpolateCamera,
  GALLERY_CAMERA_PRESETS,
  getSectionByProgress,
} from '@/lib/sections'
