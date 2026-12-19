import { describe, expect, it } from 'vitest'
import { arcLength, planPerimeter, planPoint } from '../src/domain/plan'
import type { PlanSpec } from '../src/domain/types'

const rounded: PlanSpec = { kind: 'roundedRect', halfX: 60, halfZ: 40, cornerRadius: 10 }

const expectPoint = (plan: PlanSpec, turn: number, depth: number, x: number, z: number) => {
  const point = planPoint(plan, turn, depth)
  expect(point.x).toBeCloseTo(x)
  expect(point.z).toBeCloseTo(z)
}

describe('planPoint', () => {
  it('0, 1/4, 1/2 and 3/4 turns are the middles of the +Z, +X, -Z and -X sides', () => {
    for (const depth of [0, 5]) {
      expectPoint(rounded, 0, depth, 0, 40 + depth)
      expectPoint(rounded, 0.25, depth, 60 + depth, 0)
      expectPoint(rounded, 0.5, depth, 0, -40 - depth)
      expectPoint(rounded, 0.75, depth, -60 - depth, 0)
      expectPoint(rounded, -0.25, depth, -60 - depth, 0)
    }
  })

  it('the middle of a corner is the 45° point on the corner circle', () => {
    const turn = (50 + (Math.PI * 10) / 4) / planPerimeter(rounded)
    const diagonal = Math.SQRT1_2 * 13
    expectPoint(rounded, turn, 3, 50 + diagonal, 30 + diagonal)
    expect(planPoint(rounded, turn, 3).yaw).toBeCloseTo(Math.PI / 4)
  })

  it('points are evenly spaced along the perimeter', () => {
    expect(planPerimeter(rounded)).toBeCloseTo(4 * (50 + 30) + 2 * Math.PI * 10)
    const a = planPoint(rounded, 0.01, 0)
    const b = planPoint(rounded, 0.02, 0)
    expect(b.x - a.x).toBeCloseTo(planPerimeter(rounded) * 0.01)
  })

  it('the ellipse uses the angle formula from the design as is', () => {
    const ellipse: PlanSpec = { kind: 'ellipse', radiusX: 80, radiusZ: 54 }
    const theta = 2 * Math.PI * 0.1
    expectPoint(ellipse, 0.1, 1.7, 81.7 * Math.sin(theta), 55.7 * Math.cos(theta))
  })

  it('back rows of the octagon grow in parallel and keep 45° sides', () => {
    const octagon: PlanSpec = { kind: 'chamferedRect', halfX: 69.5, halfZ: 45, chamfer: 20 }
    // Checked with the perimeter formula 411.14 + 6.6274d and the vertex formulas in the Seoul research document.
    expect(planPerimeter(octagon)).toBeCloseTo(411.14, 2)
    const vertex = 49.5 / planPerimeter(octagon)
    const cut = 20 + 0.585786 * 25.6
    expectPoint(octagon, vertex, 25.6, 95.1 - cut, 70.6)
    const middle = (49.5 + 10 * Math.SQRT2) / planPerimeter(octagon)
    expectPoint(octagon, middle, 25.6, 95.1 - cut / 2, 70.6 - cut / 2)
    expect(planPoint(octagon, middle, 0).yaw).toBeCloseTo(Math.PI / 4)
    expectPoint(octagon, 0.5, 5, 0, -50)
    expectPoint(octagon, 0.75, 5, -74.5, 0)
    expect(arcLength(octagon, 0, 1, 25.6)).toBeCloseTo(411.14 + 6.6274 * 25.6, 0)
  })

  it('a turn slightly below 0 from rounding counts as the starting point', () => {
    const octagon: PlanSpec = { kind: 'chamferedRect', halfX: 69.5, halfZ: 45, chamfer: 20 }
    expectPoint(octagon, -1e-17, 0, 0, 45)
    expectPoint(octagon, -1e-12, 0, 0, 45)
  })
})
