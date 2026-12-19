import {
  BoxGeometry,
  Color,
  Group,
  InstancedMesh,
  type Matrix4,
  MeshLambertMaterial,
  Object3D,
  SphereGeometry,
} from 'three'
import type { Player } from '../domain/players'

// Assumptions for judging distance and size. The three stacked parts make a height of 1.8 m.
const LEG = { width: 0.18, height: 0.8, depth: 0.22, offset: 0.12 }
const BODY = { width: 0.5, height: 0.76, depth: 0.3 }
const HEAD_RADIUS = 0.12
const TEAM_COLORS = [new Color(0xd92f2f), new Color(0x2446c8)]

/** Life-size player figures. For display only; left out of the view check and seat picking. */
export function createPlayerFigures(players: Player[]): Group {
  const group = new Group()
  group.name = 'players'

  const figure = new Object3D()
  const part = new Object3D()
  figure.add(part)
  const place = ({ position, yaw }: Player, x: number, y: number): Matrix4 => {
    figure.position.set(...position)
    figure.rotation.y = yaw
    part.position.set(x, y, 0)
    figure.updateMatrixWorld(true)
    return part.matrixWorld
  }

  const heads = new InstancedMesh(
    new SphereGeometry(HEAD_RADIUS, 16, 12),
    new MeshLambertMaterial({ color: 0xc99270 }),
    players.length,
  )
  heads.name = 'player-heads'
  const bodies = new InstancedMesh(
    new BoxGeometry(BODY.width, BODY.height, BODY.depth),
    new MeshLambertMaterial(),
    players.length,
  )
  bodies.name = 'player-bodies'
  const legs = new InstancedMesh(
    new BoxGeometry(LEG.width, LEG.height, LEG.depth),
    new MeshLambertMaterial({ color: 0xf2f2f2 }),
    players.length * 2,
  )
  legs.name = 'player-legs'

  players.forEach((player, index) => {
    heads.setMatrixAt(index, place(player, 0, LEG.height + BODY.height + HEAD_RADIUS))
    bodies.setMatrixAt(index, place(player, 0, LEG.height + BODY.height / 2))
    bodies.setColorAt(index, TEAM_COLORS[player.team])
    legs.setMatrixAt(index * 2, place(player, -LEG.offset, LEG.height / 2))
    legs.setMatrixAt(index * 2 + 1, place(player, LEG.offset, LEG.height / 2))
  })
  group.add(heads, bodies, legs)
  return group
}
