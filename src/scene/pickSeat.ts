import { type Camera, type InstancedMesh, type Object3D, Raycaster, Vector2 } from 'three'

interface Pointer {
  clientX: number
  clientY: number
}

type CanvasRect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

const raycaster = new Raycaster()
const ndc = new Vector2()

/** 포인터 아래의 좌석 ID를 돌려준다. 좌석이 없거나 occluders에 가리면 null이다. */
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
  const hit = raycaster.intersectObjects([seatMesh, ...occluders], false)[0]
  if (hit?.object !== seatMesh || hit.instanceId === undefined) return null
  return seatIds[hit.instanceId] ?? null
}
