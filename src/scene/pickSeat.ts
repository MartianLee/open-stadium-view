import { type Camera, type InstancedMesh, Raycaster, Vector2 } from 'three'

interface Pointer {
  clientX: number
  clientY: number
}

type CanvasRect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

const raycaster = new Raycaster()
const ndc = new Vector2()

/** 포인터 아래의 좌석 ID를 돌려준다. 좌석이 없으면 null이다. */
export function pickSeat(
  pointer: Pointer,
  rect: CanvasRect,
  camera: Camera,
  seatMesh: InstancedMesh,
  seatIds: string[],
): string | null {
  ndc.set(
    ((pointer.clientX - rect.left) / rect.width) * 2 - 1,
    1 - ((pointer.clientY - rect.top) / rect.height) * 2,
  )
  raycaster.setFromCamera(ndc, camera)
  const instanceId = raycaster.intersectObject(seatMesh, false)[0]?.instanceId
  return instanceId === undefined ? null : (seatIds[instanceId] ?? null)
}
