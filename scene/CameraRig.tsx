'use client'

import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import {
  GALLERY_CAMERA_PRESETS,
  interpolateCamera,
  isOrbitAllowed,
  isShowcaseSection,
} from '@/lib/sections'
import { CAR_LOOK_AT } from '@/models/carConfig'
import { damp } from '@/lib/easing'
import { useAppStore } from '@/store/useAppStore'

const DEFAULT_LOOK_AT = new THREE.Vector3(...CAR_LOOK_AT)

export function CameraRig() {
  const { camera } = useThree()
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const galleryPreset = useAppStore((s) => s.galleryPreset)
  const galleryOverride = useAppStore((s) => s.galleryOverride)
  const reducedMotion = useAppStore((s) => s.reducedMotion)

  const lookAtRef = useRef(new THREE.Vector3(...CAR_LOOK_AT))
  const targetPosRef = useRef(new THREE.Vector3(5.5, 2.2, 6.5))
  const orbitEnabled = isOrbitAllowed(scrollProgress) && !galleryOverride

  useFrame((_, delta) => {
    let keyframe = interpolateCamera(scrollProgress)

    if (galleryOverride && galleryPreset) {
      keyframe = GALLERY_CAMERA_PRESETS[galleryPreset]
    }

    if (isShowcaseSection(scrollProgress) && !galleryOverride) {
      const angle = scrollProgress * Math.PI * 4
      const radius = 7.5
      keyframe = {
        ...keyframe,
        position: [Math.sin(angle) * radius, 2.5, Math.cos(angle) * radius],
        lookAt: CAR_LOOK_AT,
      }
    }

    targetPosRef.current.set(...keyframe.position)
    lookAtRef.current.set(...keyframe.lookAt)

    const smoothing = reducedMotion ? 12 : 4
    camera.position.x = damp(camera.position.x, targetPosRef.current.x, smoothing, delta)
    camera.position.y = damp(camera.position.y, targetPosRef.current.y, smoothing, delta)
    camera.position.z = damp(camera.position.z, targetPosRef.current.z, smoothing, delta)

    if ('fov' in camera) {
      const perspCam = camera as THREE.PerspectiveCamera
      perspCam.fov = damp(perspCam.fov, keyframe.fov, smoothing, delta)
      perspCam.updateProjectionMatrix()
    }

    camera.lookAt(lookAtRef.current)
  })

  return (
    <OrbitControls
      enabled={orbitEnabled}
      enablePan={false}
      enableZoom={false}
      minPolarAngle={Math.PI / 4}
      maxPolarAngle={Math.PI / 2.1}
      minAzimuthAngle={-Math.PI / 6}
      maxAzimuthAngle={Math.PI / 6}
      target={DEFAULT_LOOK_AT}
    />
  )
}
