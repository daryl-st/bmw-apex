'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { getCarRotation, isEngineeringSection } from '@/lib/sections'
import { PLACEHOLDER_HEADLIGHT_OFFSETS, PLACEHOLDER_WHEEL_OFFSETS } from '@/models/carConfig'
import { useAppStore } from '@/store/useAppStore'

function Wheel({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.x += delta * 3
  })

  return (
    <group ref={ref} position={position}>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.32, 0.32, 0.22, 24]} />
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 0.24, 16]} />
        <meshStandardMaterial color="#888888" metalness={1} roughness={0.15} />
      </mesh>
    </group>
  )
}

function Headlight({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.25, 0.12, 0.08]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#1c69d4"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      <pointLight intensity={0.6} color="#1c69d4" distance={3} />
    </group>
  )
}

function PlaceholderCarBody({ wireframe }: { wireframe: boolean }) {
  const bodyMaterial = (
    <meshStandardMaterial
      color="#0d1117"
      metalness={0.95}
      roughness={0.12}
      wireframe={wireframe}
    />
  )

  return (
    <group>
      {/* Lower body */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[1.7, 0.35, 4.2]} />
        {bodyMaterial}
      </mesh>
      {/* Cabin */}
      <mesh castShadow position={[0, 0.85, -0.2]}>
        <boxGeometry args={[1.4, 0.5, 2.2]} />
        {bodyMaterial}
      </mesh>
      {/* Hood slope */}
      <mesh castShadow position={[0, 0.62, 1.3]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[1.6, 0.12, 1.4]} />
        {bodyMaterial}
      </mesh>
      {/* Rear deck */}
      <mesh castShadow position={[0, 0.58, -1.5]} rotation={[-0.15, 0, 0]}>
        <boxGeometry args={[1.65, 0.1, 1.1]} />
        {bodyMaterial}
      </mesh>
      {/* Accent line */}
      <mesh position={[0.86, 0.55, 0]}>
        <boxGeometry args={[0.02, 0.04, 3.8]} />
        <meshStandardMaterial color="#1c69d4" emissive="#1c69d4" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.86, 0.55, 0]}>
        <boxGeometry args={[0.02, 0.04, 3.8]} />
        <meshStandardMaterial color="#1c69d4" emissive="#1c69d4" emissiveIntensity={0.5} />
      </mesh>
      {/* Steering wheel hint (interior) */}
      <mesh position={[0.35, 0.82, 0.5]} rotation={[0.4, 0, -0.3]}>
        <torusGeometry args={[0.14, 0.025, 8, 24]} />
        <meshStandardMaterial color="#222222" metalness={0.8} roughness={0.2} wireframe={wireframe} />
      </mesh>
      {/* Grille */}
      <mesh position={[0, 0.48, 2.11]}>
        <boxGeometry args={[1.0, 0.2, 0.05]} />
        <meshStandardMaterial color="#1c69d4" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

export function Car() {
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
        groupRef.current.rotation.y += delta * 0.08
      }
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15} enabled={!reducedMotion}>
      <group ref={groupRef} position={[0, 0, 0]}>
        <PlaceholderCarBody wireframe={showWireframe} />
        {PLACEHOLDER_WHEEL_OFFSETS.map((pos, i) => (
          <Wheel key={i} position={pos} />
        ))}
        {PLACEHOLDER_HEADLIGHT_OFFSETS.map((pos, i) => (
          <Headlight key={i} position={pos} />
        ))}
      </group>
    </Float>
  )
}
