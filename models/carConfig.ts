export const CAR_MODEL_PATH = '/models/bmw-xm-2023.glb'

/** Target longest dimension in scene units after normalization */
export const CAR_TARGET_SIZE = 4.5

/**
 * Extra Y rotation after normalization. SketchUp export already carries a 90°
 * baked matrix — leave at 0 so the front faces the default +Z camera.
 */
export const CAR_ROTATION_Y = 0

/** Fine-tune placement after auto-centering (scene units) */
export const CAR_OFFSET: [number, number, number] = [0, 0, 0]

/** Where cameras and OrbitControls focus — roughly mid-body height */
export const CAR_LOOK_AT: [number, number, number] = [0, 0.95, 0]

export const WHEEL_MATERIALS = [
  '_2023_BMW_XM_Tires',
  '_2023_BMW_XM_Rotors',
  '_2023_BMW_XM_Rotors_1',
  '_2023_BMW_XM_BlackRims1',
] as const

export const HEADLIGHT_MATERIALS = ['_2023_BMW_XM_ChromeTrimsDRLs'] as const

export const PAINT_MATERIAL = '_2023_BMW_XM_Cape_York_Green_Metallic'

export const GLASS_MATERIALS = [
  '_2023_BMW_XM_Windows',
  '_2023_BMW_XM_Glass1',
  '_2023_BMW_XM_ThirdBrakeLightsGlass',
] as const

export const WHEEL_SPIN_SPEED = 2.5

export const MODEL_ROOT_NAME = 'model'
