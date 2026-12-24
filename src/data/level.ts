import type { PlanSpec, TierSpec } from '../domain/types'

/** The same curve, moved outward by a distance. */
function outward(plan: PlanSpec, by: number): PlanSpec {
  switch (plan.kind) {
    case 'ellipse':
      return { ...plan, radiusX: plan.radiusX + by, radiusZ: plan.radiusZ + by }
    case 'roundedRect':
      return { ...plan, halfX: plan.halfX + by, halfZ: plan.halfZ + by, cornerRadius: plan.cornerRadius + by }
    case 'chamferedRect':
      return {
        ...plan,
        halfX: plan.halfX + by,
        halfZ: plan.halfZ + by,
        chamfer: plan.chamfer + (2 - Math.SQRT2) * by,
      }
  }
}

type Profile = Pick<TierSpec, 'rows' | 'baseHeight' | 'rise'> &
  Partial<Pick<TierSpec, 'rowDepth' | 'sectionFill' | 'seating' | 'arc' | 'underside' | 'eyeHeight'>>

/**
 * One level of a venue, this far behind the front edge of the stands. Section names are our own: a name and
 * a serial number. The defaults are the estimates most venues share.
 */
export function level(front: PlanSpec, name: string, sections: number, start: number, profile: Profile): TierSpec {
  const rowDepth = profile.rowDepth ?? 0.8
  return {
    id: name,
    plan: outward(front, start + rowDepth / 2), // The eye is in the middle of the row.
    arc: { from: 0, to: 1 },
    sections: Array.from({ length: sections }, (_, i) => name + (i + 1)),
    sectionFill: 0.9,
    seating: { kind: 'pitch', pitch: 0.5 },
    eyeHeight: 1.2,
    underside: 'ground',
    ...profile,
    rowDepth,
  }
}
