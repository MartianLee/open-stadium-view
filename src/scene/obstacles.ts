import { BoxGeometry, Mesh, MeshLambertMaterial } from 'three'
import type { Obstacle } from '../domain/types'

const KIND_LABEL: Record<Obstacle['kind'], string> = {
  rail: '난간',
  pillar: '기둥',
  scoreboard: '전광판',
}

export const obstacleName = ({ kind, id }: Obstacle) => `${KIND_LABEL[kind]} ${id}`

/** 화면 표시와 시야 판정에 함께 쓰는 메시다. mesh.name이 장애물 ID다. */
export function createObstacleMeshes(obstacles: Obstacle[]): Mesh[] {
  return obstacles.map(({ id, kind, center, size }) => {
    const mesh = new Mesh(
      new BoxGeometry(...size),
      new MeshLambertMaterial({ color: kind === 'scoreboard' ? 0x2b3440 : 0xd9822b }),
    )
    mesh.name = id
    mesh.position.set(...center)
    return mesh
  })
}
