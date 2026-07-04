'use client'

import { ContactShadows, Environment, MeshReflectorMaterial } from '@react-three/drei'
import { useAppStore } from '@/store/useAppStore'

export function ShowroomEnvironment() {
  const isNightMode = useAppStore((s) => s.isNightMode)
  const isLowEnd = useAppStore((s) => s.isLowEnd)

  return (
    <>
      <Environment
        preset={isNightMode ? 'night' : 'city'}
        environmentIntensity={isNightMode ? 0.35 : 0.7}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        {isLowEnd ? (
          <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.85} />
        ) : (
          <MeshReflectorMaterial
            blur={[128, 128]}
            resolution={256}
            mixBlur={0.8}
            mixStrength={isNightMode ? 1.8 : 2.5}
            roughness={0.85}
            depthScale={0.6}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0a0a0a"
            metalness={0.55}
            mirror={0.4}
          />
        )}
      </mesh>
      {!isLowEnd && (
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.45}
          scale={14}
          blur={2}
          far={4}
          color="#000000"
        />
      )}
    </>
  )
}
