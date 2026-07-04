'use client'

import { Html, useProgress } from '@react-three/drei'

export function SceneLoader() {
  const { progress, active } = useProgress()

  if (!active) return null

  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-bmw-blue transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-silver">
          Loading {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  )
}
