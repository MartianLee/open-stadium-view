import type { StadiumSpec, TierSpec } from '../domain/types'

const FIELD = 150 // Calculated, OpenStreetMap outline of 150.2 × 149.7 m
const MARGIN = 8 // Estimated from the map outline and the published 55 m width of the seating

function level(
  id: string,
  sections: number,
  depth: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise' | 'underside'>,
): TierSpec {
  const radius = FIELD / 2 + MARGIN + depth
  return {
    id,
    plan: { kind: 'ellipse', radiusX: radius, radiusZ: radius },
    arc: { from: 0, to: 1 },
    // Our own names: a level and a serial number. Official blocks differ.
    sections: Array.from({ length: sections }, (_, i) => id + (i + 1)),
    sectionFill: 0.935, // Estimated, fitted to the seat count
    seating: { kind: 'pitch', pitch: 0.46 }, // Estimated
    rowDepth: 0.8, // Estimated
    eyeHeight: 1.2, // Estimated
    ...profile,
  }
}

export const narendraModi: StadiumSpec = {
  id: 'narendra-modi-stadium',
  name: 'Narendra Modi Stadium',
  country: 'India',
  note: 'A simplified model with about 110,000 seats, the capacity its engineers give; 132,000 is the extended capacity. The two levels and the width of the seating are public; rows and angles are estimates. The pavilion, the boxes, the roof and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/narendra-modi-stadium.md',
  sport: 'cricket',
  field: { length: FIELD, width: FIELD },
  goalLabels: { plusX: 'North wicket', minusX: 'South wicket' },
  northTurn: 0.25, // Estimated: cricket pitches are normally laid north to south
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Confirmed that LED lights line the inner edge of the roof. Height and four-light grouping estimated
      { position: [78, 42, 78], weight: 1 },
      { position: [78, 42, -78], weight: 1 },
      { position: [-78, 42, 78], weight: 1 },
      { position: [-78, 42, -78], weight: 1 },
    ],
    note: 'LED lights line the inner edge of the roof instead of towers. The model groups them into four; their height and brightness are estimates.',
  },
  tiers: [
    level('Lower', 56, 0, { rows: 40, baseHeight: 1.2, rise: 0.31, underside: 'ground' }),
    level('Upper', 64, 23, { rows: 40, baseHeight: 16.5, rise: 0.5, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [], // The size and position of the screens were not found.
}
