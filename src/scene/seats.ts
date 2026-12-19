import { BoxGeometry, InstancedMesh, MeshLambertMaterial, Object3D } from 'three'
import type { Seat, StadiumSpec } from '../domain/types'

const SEAT_SIZE = { width: 0.8, height: 0.8, depth: 0.55 }

/** 좌석을 한 메시로 묶는다. seatIds[instanceId]가 그 인스턴스의 좌석 ID다. */
export function createSeatMesh(spec: StadiumSpec, seats: Seat[]) {
  const mesh = new InstancedMesh(
    new BoxGeometry(SEAT_SIZE.width, SEAT_SIZE.height, SEAT_SIZE.depth),
    new MeshLambertMaterial({ color: 0x3f7fd1 }),
    seats.length,
  )
  mesh.name = 'seats'

  const placement = new Object3D()
  seats.forEach((seat, index) => {
    const [x, eyeY, z] = seat.position
    const floorY = eyeY - spec.stands.eyeHeight
    placement.position.set(x, floorY + SEAT_SIZE.height / 2, z)
    placement.rotation.y = Math.atan2(x - seat.lookAt[0], z - seat.lookAt[2])
    placement.updateMatrix()
    mesh.setMatrixAt(index, placement.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.computeBoundingSphere()

  return { mesh, seatIds: seats.map((seat) => seat.id) }
}
