'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { getCarRotation, isEngineeringSection } from '@/lib/sections'
import { prepareCarRoot } from '@/lib/normalizeModel'
import {
  CAR_MODEL_PATH,
  GLASS_MATERIALS,
  HEADLIGHT_MATERIALS,
  PAINT_MATERIAL,
  WHEEL_MATERIALS,
  WHEEL_SPIN_SPEED,
} from '@/models/carConfig'
import { useAppStore } from '@/store/useAppStore'

function matchesMaterial(
  material: THREE.Material | THREE.Material[],
  names: readonly string[],
): boolean {
  const mat = Array.isArray(material) ? material[0] : material
  return mat?.name ? names.includes(mat.name) : false
}

function isPBRMaterial(mat: THREE.Material): mat is THREE.MeshStandardMaterial {
  return 'metalness' in mat && 'roughness' in mat
}

function enhanceMaterials(root: THREE.Object3D) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return

    child.frustumCulled = true
    child.castShadow = false
    child.receiveShadow = false

    const materials = Array.isArray(child.material) ? child.material : [child.material]

    materials.forEach((mat) => {
      if (!isPBRMaterial(mat)) return

      if (mat.name === PAINT_MATERIAL) {
        mat.envMapIntensity = 1.8
      }

      if (matchesMaterial(mat, HEADLIGHT_MATERIALS)) {
        mat.emissive = new THREE.Color('#fff8f0')
        mat.emissiveIntensity = 2.0
        mat.toneMapped = false
      }

      if (matchesMaterial(mat, GLASS_MATERIALS)) {
        mat.transparent = true
        mat.depthWrite = false
      }
    })
  })
}

function collectWheelMeshes(root: THREE.Object3D): THREE.Object3D[] {
  const wheels: THREE.Object3D[] = []
  root.traverse((child) => {
    if (child instanceof THREE.Mesh && matchesMaterial(child.material, WHEEL_MATERIALS)) {
      wheels.push(child)
    }
  })
  return wheels
}

function CarModel({ wireframe }: { wireframe: boolean }) {
  const { scene: loadedScene } = useGLTF(CAR_MODEL_PATH, true)
  const wheelRefs = useRef<THREE.Object3D[]>([])

  const carRoot = useMemo(() => {
    const root = prepareCarRoot(loadedScene)
    enhanceMaterials(root)
    wheelRefs.current = collectWheelMeshes(root)
    return root
  }, [loadedScene])

  useEffect(() => {
    carRoot.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      const isGlass = matchesMaterial(child.material, GLASS_MATERIALS)
      const materials = Array.isArray(child.material) ? child.material : [child.material]

      materials.forEach((mat) => {
        if (isPBRMaterial(mat) && !isGlass) {
          mat.wireframe = wireframe
        }
      })
    })
  }, [carRoot, wireframe])

  useFrame((_, delta) => {
    wheelRefs.current.forEach((wheel) => {
      wheel.rotation.z += delta * WHEEL_SPIN_SPEED
    })
  })

  return <primitive object={carRoot} />
}

export function Car({ enableFloat = false }: { enableFloat?: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const scrollProgress = useAppStore((s) => s.scrollProgress)
  const wireframeMode = useAppStore((s) => s.wireframeMode)
  const reducedMotion = useAppStore((s) => s.reducedMotion)
  const activeSection = useAppStore((s) => s.activeSection)

  const showWireframe = wireframeMode || isEngineeringSection(scrollProgress)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const targetRotation = getCarRotation(scrollProgress)
    if (!reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        1 - Math.exp(-3 * delta),
      )
      if (activeSection === 'hero') {
        groupRef.current.rotation.y += delta * 0.04
      }
    }
  })

  const car = (
    <group ref={groupRef}>
      <CarModel wireframe={showWireframe} />
      <pointLight position={[0, 1.5, 3]} intensity={0.9} color="#fff8f0" distance={8} />
    </group>
  )

  if (enableFloat && !reducedMotion) {
    return (
      <Float speed={0.6} rotationIntensity={0.015} floatIntensity={0.06}>
        {car}
      </Float>
    )
  }

  return car
}

useGLTF.preload(CAR_MODEL_PATH, true)
