export const WHEEL_NAMES = ['wheel-fl', 'wheel-fr', 'wheel-rl', 'wheel-rr'] as const
export const HEADLIGHT_NAMES = ['headlight-l', 'headlight-r'] as const

export const CAR_MODEL_PATH = '/models/bmw-apex.glb'

export const PLACEHOLDER_WHEEL_OFFSETS: [number, number, number][] = [
  [-0.85, 0.28, 1.1],
  [0.85, 0.28, 1.1],
  [-0.85, 0.28, -1.1],
  [0.85, 0.28, -1.1],
]

export const PLACEHOLDER_HEADLIGHT_OFFSETS: [number, number, number][] = [
  [-0.55, 0.55, 1.85],
  [0.55, 0.55, 1.85],
]
