'use client'

import { Environment } from '@react-three/drei'
import { useAppStore } from '@/store/useAppStore'

export function ShowroomEnvironment() {
  const isNightMode = useAppStore((s) => s.isNightMode)
  const isLowEnd = useAppStore((s) => s.isLowEnd)

  const environmentIntensity = isNightMode
    ? 0.45
    : isLowEnd
      ? 0.55
      : 0.8

  return (
    <>
      <Environment
        preset={isNightMode ? 'night' : 'city'}
        environmentIntensity={environmentIntensity}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={isLowEnd ? 0.35 : 0.55}
          roughness={0.88}
        />
      </mesh>
    </>
  )
}
