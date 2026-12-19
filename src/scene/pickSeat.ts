import { type Camera, type InstancedMesh, type Object3D, Raycaster, Vector2 } from 'three'

interface Pointer {
  clientX: number
  clientY: number
}

type CanvasRect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

const raycaster = new Raycaster()
const ndc = new Vector2()

/** Returns the seat ID under the pointer, or null when there is no seat or an occluder hides it. */
export function pickSeat(
  pointer: Pointer,
  rect: CanvasRect,
  camera: Camera,
  seatMesh: InstancedMesh,
  seatIds: string[],
  occluders: Object3D[] = [],
): string | null {
  ndc.set(
    ((pointer.clientX - rect.left) / rect.width) * 2 - 1,
    1 - ((pointer.clientY - rect.top) / rect.height) * 2,
  )
  raycaster.setFromCamera(ndc, camera)
  const hit = raycaster.intersectObjects([seatMesh, ...occluders], true)[0]
  if (hit?.object !== seatMesh || hit.instanceId === undefined) return null
  return seatIds[hit.instanceId] ?? null
}
