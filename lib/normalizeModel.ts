import * as THREE from 'three'
import {
  CAR_LOOK_AT,
  CAR_OFFSET,
  CAR_ROTATION_Y,
  CAR_TARGET_SIZE,
  MODEL_ROOT_NAME,
} from '@/models/carConfig'

const JUNK_NODE_NAMES = new Set([
  'skp_camera_Last_Saved_SketchUp_View',
  'SketchUp',
  'Scene',
  'image_0',
  'image_1',
])

/**
 * Extract the car subtree, normalize scale, center on origin, and ground at Y=0.
 */
export function prepareCarRoot(source: THREE.Object3D): THREE.Group {
  const pivot = new THREE.Group()
  const body = new THREE.Group()
  const modelNode = source.getObjectByName(MODEL_ROOT_NAME)

  if (modelNode) {
    body.add(modelNode.clone(true))
  } else {
    const fallback = source.clone(true)
    fallback.children = fallback.children.filter(
      (child) => !JUNK_NODE_NAMES.has(child.name),
    )
    body.add(fallback)
  }

  body.updateMatrixWorld(true)

  const box = new THREE.Box3().setFromObject(body)
  const maxDim = Math.max(...box.getSize(new THREE.Vector3()).toArray()) || 1
  body.scale.setScalar(CAR_TARGET_SIZE / maxDim)
  body.updateMatrixWorld(true)

  const fitted = new THREE.Box3().setFromObject(body)
  const center = fitted.getCenter(new THREE.Vector3())
  body.position.set(-center.x, -fitted.min.y, -center.z)

  pivot.add(body)
  pivot.rotation.y = CAR_ROTATION_Y
  pivot.position.set(...CAR_OFFSET)
  pivot.updateMatrixWorld(true)

  return pivot
}

export function getCarLookAt(): [number, number, number] {
  return CAR_LOOK_AT
}
