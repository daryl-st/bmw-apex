'use client'

import { ContactShadows, Environment, MeshReflectorMaterial } from '@react-three/drei'
import { useAppStore } from '@/store/useAppStore'

export function ShowroomEnvironment() {
  const isNightMode = useAppStore((s) => s.isNightMode)

  return (
    <>
      <Environment
        preset={isNightMode ? 'night' : 'city'}
        environmentIntensity={isNightMode ? 0.4 : 0.75}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[256, 256]}
          resolution={512}
          mixBlur={1}
          mixStrength={isNightMode ? 2 : 3}
          roughness={0.85}
          depthScale={0.8}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0a0a0a"
          metalness={0.6}
          mirror={0.5}
        />
      </mesh>
      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.55}
        scale={12}
        blur={2.5}
        far={4}
        color="#000000"
      />
    </>
  )
}
