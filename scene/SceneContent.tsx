'use client'

import dynamic from 'next/dynamic'
import { Lighting } from './Lighting'
import { ShowroomEnvironment } from './Environment'
import { CameraRig } from './CameraRig'
import { Car } from './Car'
import { useAppStore } from '@/store/useAppStore'

const PostProcessing = dynamic(
  () => import('./PostProcessing').then((m) => m.PostProcessing),
  { ssr: false },
)
const TechParticles = dynamic(
  () => import('./effects/TechParticles').then((m) => m.TechParticles),
  { ssr: false },
)
const ShowcaseParticles = dynamic(
  () => import('./effects/ShowcaseParticles').then((m) => m.ShowcaseParticles),
  { ssr: false },
)

export function SceneContent() {
  const isLowEnd = useAppStore((s) => s.isLowEnd)
  const enableEffects = !isLowEnd

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 14, 32]} />
      <Lighting />
      <ShowroomEnvironment />
      <CameraRig />
      <Car enableFloat={enableEffects} />
      {enableEffects && <TechParticles />}
      {enableEffects && <ShowcaseParticles />}
      {enableEffects && <PostProcessing />}
    </>
  )
}
