import { type InstancedMesh, type Object3D, type PerspectiveCamera, Raycaster, Vector2, Vector3 } from 'three'

interface Pointer {
  clientX: number
  clientY: number
}

type CanvasRect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

const raycaster = new Raycaster()
const ndc = new Vector2()
const forward = new Vector3()

/** Returns the seat ID under the pointer, or null when there is no seat or an occluder hides it. */
export function pickSeat(
  pointer: Pointer,
  rect: CanvasRect,
  camera: PerspectiveCamera,
  seatMesh: InstancedMesh,
  seatIds: string[],
  occluders: Object3D[] = [],
): string | null {
  ndc.set(
    ((pointer.clientX - rect.left) / rect.width) * 2 - 1,
    1 - ((pointer.clientY - rect.top) / rect.height) * 2,
  )
  raycaster.setFromCamera(ndc, camera)
  // Pick only what is drawn. The camera cuts at a depth, which a slanted ray reaches after a longer way.
  const slant = raycaster.ray.direction.dot(camera.getWorldDirection(forward))
  raycaster.near = camera.near / slant
  raycaster.far = camera.far / slant
  const hit = raycaster.intersectObjects([seatMesh, ...occluders], true)[0]
  if (hit?.object !== seatMesh || hit.instanceId === undefined) return null
  return seatIds[hit.instanceId] ?? null
}
