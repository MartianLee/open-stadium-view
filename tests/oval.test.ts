import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { describeVenue } from './describeVenue'

describe('oval seed', () => {
  it('field size and section count match the design', () => {
    expect(oval.id).toBe('oval')
    expect(oval.field).toEqual({ length: 105, width: 68 })
    expect(oval.tiers).toHaveLength(1)
    expect(oval.tiers[0].sections).toHaveLength(16)
    expect(oval.defaultFov).toBe(60)
  })

  it('stand dimensions match the design', () => {
    expect(oval.tiers[0]).toMatchObject({
      plan: { kind: 'ellipse', radiusX: 80, radiusZ: 54 },
      rows: 8,
      seating: { kind: 'fixed', seatsPerRow: 11 },
      rowDepth: 0.85,
      baseHeight: 1,
      rise: 0.4,
      eyeHeight: 1.2,
    })
  })

  it('centers and sizes of pillar P1 and rail R1 match the design', () => {
    expect(oval.obstacles).toEqual([
      { id: 'P1', kind: 'pillar', center: [0, 3, 50], size: [0.6, 6, 0.6] },
      { id: 'R1', kind: 'rail', center: [0, 2.1, 52], size: [16, 0.08, 0.08] },
    ])
  })
})

describeVenue(oval, { capacity: 1408, tolerance: 0 })
