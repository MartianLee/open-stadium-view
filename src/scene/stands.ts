import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshLambertMaterial,
  ShapeUtils,
  Vector2,
} from 'three'
import { planPerimeter, planPoint } from '../domain/plan'
import type { PlanSpec, TierSpec } from '../domain/types'

const SEGMENTS_PER_TURN = 256
const SLAB_THICKNESS = 0.4

/** 열마다 한 단씩 올라가는 단면을 평면 곡선을 따라 밀어 관중석을 만든다. */
export function createStand(tier: TierSpec): Mesh {
  const profile = createProfile(tier)
  const turns = sampleTurns(tier.plan, tier.arc)

  const positions: number[] = []
  for (const turn of turns) {
    for (const { x: depth, y } of profile) {
      const point = planPoint(tier.plan, turn, depth)
      positions.push(point.x, y, point.z)
    }
  }

  const indices: number[] = []
  for (let ring = 0; ring < turns.length - 1; ring++) {
    for (let i = 0; i < profile.length; i++) {
      const next = (i + 1) % profile.length
      const a = ring * profile.length + i
      const b = ring * profile.length + next
      const c = a + profile.length
      const d = b + profile.length
      indices.push(a, c, b, c, d, b)
    }
  }
  if (tier.arc.to - tier.arc.from < 1 - 1e-9) {
    // 한 바퀴를 돌지 않는 스탠드는 양 끝을 막는다.
    const last = (turns.length - 1) * profile.length
    for (const [a, b, c] of ShapeUtils.triangulateShape(profile, [])) {
      indices.push(a, b, c, last + a, last + b, last + c)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  const mesh = new Mesh(
    geometry,
    new MeshLambertMaterial({ color: 0xb4bcc4, flatShading: true, side: DoubleSide }),
  )
  mesh.name = `stand-${tier.id}`
  return mesh
}

/** 닫힌 단면이다. x는 첫 열 눈 위치에서 바깥으로 떨어진 거리, y는 높이다. */
function createProfile({ rows, rowDepth, baseHeight, rise, underside }: TierSpec) {
  const profile: Vector2[] = []
  for (let row = 0; row < rows; row++) {
    const floor = baseHeight + row * rise
    profile.push(new Vector2((row - 0.5) * rowDepth, floor))
    profile.push(new Vector2((row + 0.5) * rowDepth, floor))
  }
  const inner = -0.5 * rowDepth
  const outer = (rows - 0.5) * rowDepth
  const slab = underside === 'slab'
  profile.push(
    new Vector2(outer, slab ? baseHeight + (rows - 1) * rise - SLAB_THICKNESS : 0),
    new Vector2(inner, slab ? baseHeight - SLAB_THICKNESS : 0),
  )
  return profile
}

/** 일정한 간격에 직선과 모서리의 경계를 더해 모서리가 깎이지 않게 한다. */
function sampleTurns(plan: PlanSpec, { from, to }: TierSpec['arc']) {
  const count = Math.max(1, Math.ceil((to - from) * SEGMENTS_PER_TURN))
  const turns = Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count)
  if (plan.kind === 'roundedRect') {
    const straight = (plan.halfX - plan.cornerRadius) / planPerimeter(plan)
    const corner = ((Math.PI / 2) * plan.cornerRadius) / planPerimeter(plan)
    for (let half = Math.floor(from * 2); half <= Math.ceil(to * 2); half++) {
      for (const offset of [straight, straight + corner]) {
        turns.push(half / 2 + offset, half / 2 - offset)
      }
    }
  }
  return turns.filter((turn) => turn >= from && turn <= to).sort((a, b) => a - b)
}
