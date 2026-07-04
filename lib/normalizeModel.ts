import { Group, Box3, Vector3 } from 'three'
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

const _size = new Vector3()
const _center = new Vector3()

export function prepareCarRoot(source: Group): Group {
  const pivot = new Group()
  const body = new Group()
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

  const box = new Box3().setFromObject(body)
  box.getSize(_size)
  const maxDim = Math.max(_size.x, _size.y, _size.z) || 1
  body.scale.setScalar(CAR_TARGET_SIZE / maxDim)
  body.updateMatrixWorld(true)

  const fitted = new Box3().setFromObject(body)
  fitted.getCenter(_center)
  body.position.set(-_center.x, -fitted.min.y, -_center.z)

  pivot.add(body)
  pivot.rotation.y = CAR_ROTATION_Y
  pivot.position.set(...CAR_OFFSET)
  pivot.updateMatrixWorld(true)

  return pivot
}

export function getCarLookAt(): [number, number, number] {
  return CAR_LOOK_AT
}
