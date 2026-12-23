import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // Confirmed
const rowDepth = 0.8 // Estimated

/** One level that runs all the way around. Section 1 starts at the middle of the south side. */
function level(
  id: string,
  start: number,
  sections: number,
  angle: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'underside'>,
): TierSpec {
  const d = start + rowDepth / 2 // The eye is in the middle of the row.
  return {
    id,
    // Estimated from photos: wide margins around the pitch, gently curved corners.
    plan: { kind: 'roundedRect', halfX: 66 + d, halfZ: 46 + d, cornerRadius: 30 + d },
    arc: { from: 0, to: 1 },
    sections: Array.from({ length: sections }, (_, i) => id + (i + 1)),
    sectionFill: 0.88, // Estimated
    seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
    rowDepth,
    rise: rowDepth * Math.tan((angle * Math.PI) / 180),
    eyeHeight: 1.2, // Estimated
    ...profile,
  }
}

export const wembley: StadiumSpec = {
  id: 'wembley',
  name: 'Wembley Stadium',
  country: 'United Kingdom',
  note: 'A simplified model. The seats on each of the three levels are public; rows, angles and distances are estimates checked against photos. The arch, the roof and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/wembley.md',
  sport: 'football',
  field,
  goalLabels: { plusX: 'East goal', minusX: 'West goal' },
  northTurn: 0.5, // Calculated: the pitch runs east to west on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, rows of lights under the north and south roof
      { position: [30, 45, 55], weight: 1 },
      { position: [30, 45, -55], weight: 1 },
      { position: [-30, 45, 55], weight: 1 },
      { position: [-30, 45, -55], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness, a UEFA minimum of 1,400 lux, and the light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that each level reaches its confirmed number of seats.
    level('Lower', 0, 44, 23, { rows: 41, baseHeight: 1.5, underside: 'ground' }),
    level('Middle', 31, 52, 26, { rows: 15, baseHeight: 17.5, underside: 'slab' }),
    level('Upper', 41, 52, 32, { rows: 31, baseHeight: 26.5, underside: 'slab' }),
  ],
  defaultFov: 60, // Shared display setting
  obstacles: [], // The size and position of the two screens were not found.
}
