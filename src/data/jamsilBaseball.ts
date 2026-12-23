import type { StadiumSpec } from '../domain/types'

const RADIUS = 73.2 // Calculated, the circle through both foul poles (100 m) and center field (125 m)
const HOME_X = RADIUS - 125
const FOUL_WIDTH = 20 // Estimated
const SETBACK = 1 // Estimated, from the edge of the field to the first row

// The 45° corners of an octagon run parallel to the foul lines, and its -X side is the backstop.
function infield(d0: number) {
  const half = RADIUS + SETBACK
  const chamfer = 2 * half + HOME_X - (FOUL_WIDTH + SETBACK) * Math.SQRT2
  return {
    kind: 'chamferedRect' as const,
    halfX: half + d0,
    halfZ: half + d0,
    chamfer: chamfer + (2 - Math.SQRT2) * d0,
  }
}

function sections(name: string, count: number) {
  // Our own names: a stand and a serial number. Official block numbers differ.
  return Array.from({ length: count }, (_, i) => name + (i + 1))
}

const seat = {
  seating: { kind: 'pitch' as const, pitch: 0.5 }, // Estimated
  rowDepth: 0.8, // Estimated
  eyeHeight: 1.2, // Estimated
}

const deck = { ...seat, arc: { from: 0.483, to: 1.017 }, sectionFill: 0.82 } // Estimated, ends short of the poles
const outfield = {
  ...seat,
  plan: { kind: 'ellipse' as const, radiusX: 75, radiusZ: 75 },
  sectionFill: 0.86,
  rows: 18, // Estimated from a photo
  baseHeight: 2.6, // Estimated, level with the top of the fence
  rise: 0.4,
  underside: 'ground' as const,
}

export const jamsilBaseball: StadiumSpec = {
  id: 'jamsil-baseball',
  name: 'Jamsil Baseball Stadium',
  country: 'South Korea',
  note: 'A simplified model of the stadium as it was in its last season, 2026. The fence distances and seat count are public; the stands are estimates checked against photos. The roof and scoreboard are left out. The real view from a seat may differ.',
  research: 'docs/venues/jamsil-baseball.md',
  sport: 'baseball',
  field: { length: RADIUS * 2, width: RADIUS * 2 },
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, fenceHeight: 2.6 },
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.806, // Estimated from a satellite image: center field at about 200° from north
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated from a photo that shows two towers beyond the outfield and one near each pole
      { position: [88, 40, 25], weight: 1 },
      { position: [88, 40, -25], weight: 1 },
      { position: [0, 40, 100], weight: 1 },
      { position: [0, 40, -100], weight: 1 },
    ],
    note: 'No illuminance or tower height was found, so both are estimates: the brightness is borrowed from Michigan Stadium, and the light positions follow a photo.',
  },
  tiers: [
    {
      id: 'Lower',
      ...deck,
      plan: infield(0),
      sections: sections('Lower', 24),
      rows: 25, // Estimated
      baseHeight: 1, // Estimated
      rise: 0.36, // Estimated
      underside: 'ground',
    },
    {
      id: 'Upper',
      ...deck,
      plan: infield(19),
      sections: sections('Upper', 28),
      rows: 15, // Estimated
      baseHeight: 14, // Estimated
      rise: 0.52, // Estimated
      underside: 'slab',
    },
    // Seen from home plate, right field is on the +Z side.
    { id: 'Left', ...outfield, arc: { from: 0.285, to: 0.455 }, sections: sections('Left', 9) },
    { id: 'Right', ...outfield, arc: { from: 0.045, to: 0.215 }, sections: sections('Right', 9) },
  ],
  defaultFov: 60,
  obstacles: [],
}
