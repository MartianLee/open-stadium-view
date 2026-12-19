import { BoxGeometry, InstancedMesh, MeshLambertMaterial, Object3D } from 'three'
import { seatSpacing } from '../domain/plan'
import type { Seat, StadiumSpec } from '../domain/types'

const SEAT_HEIGHT = 0.8
const MAX_WIDTH = 0.8
const MAX_DEPTH = 0.55

/** 좌석을 한 메시로 묶는다. seatIds[instanceId]가 그 인스턴스의 좌석 ID다. */
export function createSeatMesh(spec: StadiumSpec, seats: Seat[]) {
  const mesh = new InstancedMesh(
    new BoxGeometry(1, 1, 1),
    new MeshLambertMaterial({ color: 0x3f7fd1 }),
    seats.length,
  )
  mesh.name = 'seats'

  // 좌석 간격과 열 깊이가 층마다 다르므로 상자 크기도 층에 맞춘다.
  const bySection = new Map(
    spec.tiers.flatMap((tier) => {
      const width = Math.min(MAX_WIDTH, seatSpacing(tier) * 0.85)
      const depth = Math.min(MAX_DEPTH, tier.rowDepth * 0.65)
      return tier.sections.map((section) => [
        section,
        { width, depth, eyeHeight: tier.eyeHeight },
      ] as const)
    }),
  )

  const placement = new Object3D()
  seats.forEach((seat, index) => {
    const shape = bySection.get(seat.section)
    if (!shape) throw new Error(`${seat.section}구역이 속한 층이 없습니다.`)
    const [x, eyeY, z] = seat.position
    placement.position.set(x, eyeY - shape.eyeHeight + SEAT_HEIGHT / 2, z)
    placement.rotation.y = seat.yaw
    placement.scale.set(shape.width, SEAT_HEIGHT, shape.depth)
    placement.updateMatrix()
    mesh.setMatrixAt(index, placement.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.computeBoundingSphere()

  return { mesh, seatIds: seats.map((seat) => seat.id) }
}
