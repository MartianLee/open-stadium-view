import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshLambertMaterial,
  ShapeUtils,
  Vector2,
} from 'three'
import { arcAt, groundedFrom, planPoint, sampleTurns } from '../domain/plan'
import type { PlanSpec, TierSpec } from '../domain/types'

const SEGMENTS_PER_TURN = 256
const SLAB_THICKNESS = 0.2 // At the thinnest point, the outer edge of each step
const MAX_BEND = 0.1 // Radians per segment. Back rows 60 m from a corner's center then stay within 0.1 m of the curve.

/**
 * Builds a stand by sweeping a profile that steps up once per row along the plan curve.
 * It needs all levels of the venue to know what it stands on.
 */
export function createStand(tier: TierSpec, tiers: TierSpec[]): Mesh {
  const profile = createProfile(tier, tier.underside === 'ground' ? -0.5 * tier.rowDepth : groundedFrom(tier, tiers))
  const { from, to } = tier.arc
  const count = Math.max(1, Math.ceil((to - from) * SEGMENTS_PER_TURN))
  const turns = roundCorners(tier.plan, sampleTurns(tier.plan, from, to, count))

  const positions: number[] = []
  for (const turn of turns) {
    for (const { x: depth, y } of profile) {
      // Behind a sloped end, the surplus samples of a row meet on the slope.
      const arc = arcAt(tier, depth)
      const point = planPoint(tier.plan, Math.min(arc.to, Math.max(arc.from, turn)), depth)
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
  if (to - from < 1 - 1e-9) {
    // Close both ends of a stand that does not go all the way around.
    const last = (turns.length - 1) * profile.length
    for (const [end, start] of [['from', 0], ['to', last]] as const) {
      if (tier.trim?.end === end) {
        // A sloped end is not flat, so it is closed step by step down to the ground.
        for (let i = 0; i < tier.rows * 2 - 1; i++) {
          const base = positions.length / 3
          for (const vertex of [start + i, start + i + 1]) {
            const [x, y, z] = positions.slice(vertex * 3, vertex * 3 + 3)
            positions.push(x, y, z, x, 0, z)
          }
          indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2)
        }
      } else {
        for (const [a, b, c] of ShapeUtils.triangulateShape(profile, [])) indices.push(start + a, start + b, start + c)
      }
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

/** Adds samples in tight corners, where even steps along the first row bend too much for the back rows. */
function roundCorners(plan: PlanSpec, turns: number[]) {
  if (plan.kind !== 'roundedRect') return turns
  return turns.flatMap((turn, i) => {
    if (i === 0) return [turn]
    const before = turns[i - 1]
    const bend = planPoint(plan, turn, 0).yaw - planPoint(plan, before, 0).yaw
    const steps = Math.max(1, Math.ceil(Math.abs(Math.atan2(Math.sin(bend), Math.cos(bend))) / MAX_BEND))
    return Array.from({ length: steps }, (_, step) => before + ((turn - before) * (step + 1)) / steps)
  })
}

/**
 * A closed profile. x is the distance outward from the first row's eye position and y is height.
 * It is filled down to the ground from the depth `grounded` outward, or not at all if that is null.
 */
function createProfile({ rows, rowDepth, baseHeight, rise }: TierSpec, grounded: number | null) {
  const profile: Vector2[] = []
  for (let row = 0; row < rows; row++) {
    const floor = baseHeight + row * rise
    profile.push(new Vector2((row - 0.5) * rowDepth, floor))
    profile.push(new Vector2((row + 0.5) * rowDepth, floor))
  }
  const inner = -0.5 * rowDepth
  const outer = (rows - 0.5) * rowDepth
  if (grounded !== null) profile.push(new Vector2(outer, 0), new Vector2(grounded, 0))
  if (grounded === inner) return profile
  // Level below the first row, then parallel to the steps, so it never comes closer than the thickness.
  const bottom = baseHeight - SLAB_THICKNESS
  const flat = 0.5 * rowDepth
  const end = grounded ?? outer
  if (end > flat) profile.push(new Vector2(end, bottom + ((end - flat) / rowDepth) * rise))
  profile.push(new Vector2(Math.min(end, flat), bottom), new Vector2(inner, bottom))
  return profile
}
