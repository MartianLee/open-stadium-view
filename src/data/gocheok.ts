import type { StadiumSpec, TierSpec } from '../domain/types'

const RADIUS = 73.1 // Calculated, the circle through both foul poles (99 m) and center field (122 m)
const HOME_X = RADIUS - 122
const FOUL_WIDTH = 15 // Estimated
const BACKSTOP = 15 // Estimated from the published 14 m between the catcher and the nearest seats
const SETBACK = 1 // Estimated, from the edge of the field to the first row

// The 45° corners of an octagon run parallel to the foul lines, and its -X side is the backstop.
function infield(d0: number) {
  const halfX = BACKSTOP - HOME_X + SETBACK
  const halfZ = RADIUS + SETBACK
  const chamfer = halfX + halfZ + HOME_X - (FOUL_WIDTH + SETBACK) * Math.SQRT2
  return {
    kind: 'chamferedRect' as const,
    halfX: halfX + d0,
    halfZ: halfZ + d0,
    chamfer: chamfer + (2 - Math.SQRT2) * d0,
  }
}

const circle = (d0: number) => ({
  kind: 'ellipse' as const,
  radiusX: RADIUS + 1.5 + d0,
  radiusZ: RADIUS + 1.5 + d0,
})

/** Every value apart from the seat totals is an estimate checked against photos. */
function stand(
  id: string,
  count: number,
  from: number,
  to: number,
  profile: Pick<TierSpec, 'plan' | 'rows' | 'baseHeight' | 'rise' | 'underside'>,
): TierSpec {
  return {
    id,
    arc: { from, to },
    // Our own names: a stand and a serial number. Official block numbers differ.
    sections: Array.from({ length: count }, (_, i) => id + (i + 1)),
    sectionFill: 0.86,
    seating: { kind: 'pitch', pitch: 0.5 },
    rowDepth: 0.8,
    eyeHeight: 1.2,
    ...profile,
  }
}

const lower = { plan: infield(0), baseHeight: 1, rise: 0.36, underside: 'ground' as const }

export const gocheok: StadiumSpec = {
  id: 'gocheok-sky-dome',
  name: 'Gocheok Sky Dome',
  country: 'South Korea',
  note: 'A simplified model. The fence distances, seat count and field brightness are public; the stands are estimates checked against photos. The roof frame and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/gocheok-sky-dome.md',
  sport: 'baseball',
  field: { length: RADIUS * 2, width: RADIUS * 2 },
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, backstop: BACKSTOP, fenceHeight: 4 },
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 1000, // Estimated
      grid: { length: 130, width: 100, height: 42 }, // Estimated from photos: lights hang from the ring around the skylight
    },
    horizontalLux: 3000, // Confirmed for the infield
    fixtureCount: null,
    lights: [ // Estimated from photos that show banks of lights on the ring
      { position: [35, 42, 35], weight: 1 },
      { position: [35, 42, -35], weight: 1 },
      { position: [-35, 42, 35], weight: 1 },
      { position: [-35, 42, -35], weight: 1 },
    ],
    note: 'The city published 3,000 lux for the infield. The height and position of the lights and the brightness of the stands are estimates.',
  },
  tiers: [
    stand('Lower', 22, 0.585, 0.915, { ...lower, rows: 24 }),
    // Short stands toward the poles, where the building narrows.
    stand('LeftLine', 3, 0.53, 0.585, { ...lower, rows: 9 }),
    stand('RightLine', 3, 0.915, 0.97, { ...lower, rows: 9 }),
    stand('Upper', 24, 0.59, 0.91, { plan: infield(16), rows: 17, baseHeight: 14, rise: 0.52, underside: 'slab' }),
    // Seen from home plate, right field is on the +Z side.
    stand('Outfield', 18, 0.05, 0.45, { plan: circle(0), rows: 10, baseHeight: 4, rise: 0.36, underside: 'ground' }),
    stand('Center', 7, 0.165, 0.335, { plan: circle(9), rows: 13, baseHeight: 12, rise: 0.48, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [], // The size of the screens is public, but not their exact position
}
