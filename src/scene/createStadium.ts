import { CircleGeometry, Group, Mesh, MeshLambertMaterial } from 'three'
import { stadiumExtent } from '../domain/plan'
import { placePlayers } from '../domain/players'
import type { Seat, StadiumSpec } from '../domain/types'
import { createField } from './field'
import { createObstacleMeshes } from './obstacles'
import { createPlayerFigures } from './players'
import { createSeatMesh } from './seats'
import { createStand } from './stands'

/** 선수 배치는 장면을 만들 때 한 번 정해지고 장면이 사라질 때까지 유지된다. */
export function createStadium(
  spec: StadiumSpec,
  seats: Seat[],
  playerSeed = Math.floor(Math.random() * 2 ** 32),
) {
  const group = new Group()
  const { surface, goals } = createField(spec)
  const { mesh: seatMesh, seatIds } = createSeatMesh(spec, seats)
  const standMeshes = spec.tiers.map(createStand)
  const obstacleMeshes = createObstacleMeshes(spec.obstacles)
  // 조감에서 좌석을 가리는 물체다. 시야 판정에는 obstacleMeshes만 쓴다.
  // 전광판은 조감에서 비쳐 보이므로 뒤에 보이는 좌석을 고를 수 있게 뺀다.
  // 선수는 크기를 가늠하는 표시일 뿐이라 두 목록에 모두 넣지 않는다.
  const solidObstacles = obstacleMeshes.filter((_, i) => spec.obstacles[i].kind !== 'scoreboard')
  const pickOccluders = [...standMeshes, ...solidObstacles, ...goals]
  const players = createPlayerFigures(placePlayers(spec, playerSeed))
  group.add(createGround(spec), surface, players, seatMesh)
  group.add(...standMeshes, ...obstacleMeshes, ...goals)

  return { group, seatMesh, seatIds, standMeshes, obstacleMeshes, pickOccluders }
}

function createGround(spec: StadiumSpec) {
  const ground = new Mesh(
    new CircleGeometry(stadiumExtent(spec).radius + 6, 96),
    new MeshLambertMaterial({ color: 0x59616b }),
  )
  ground.name = 'ground'
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.1
  return ground
}
