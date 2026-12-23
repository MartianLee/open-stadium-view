import type { StadiumSpec, TierSpec } from '../domain/types'

const rowDepth = 0.8 // Estimated

/** Section 1 starts at from. Rows are estimated so that each level reaches its confirmed number of seats. */
function level(
  id: string,
  start: number,
  sections: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise' | 'underside' | 'sectionFill'>,
  arc = { from: 0, to: 1 },
): TierSpec {
  const d = start + rowDepth / 2 // The eye is in the middle of the row.
  return {
    id,
    // The first row stands just outside the confirmed 120 × 79 m pitch area. The corner radius is an estimate.
    plan: { kind: 'roundedRect', halfX: 61.5 + d, halfZ: 41 + d, cornerRadius: 5 + d },
    arc,
    sections: Array.from({ length: sections }, (_, i) => id + (i + 1)),
    seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
    rowDepth,
    eyeHeight: 1.2, // Estimated
    ...profile,
  }
}

export const principality: StadiumSpec = {
  id: 'principality-stadium',
  name: 'Principality Stadium',
  country: 'United Kingdom',
  note: 'A simplified model. The seats on each of the three levels are public; rows, angles and distances are estimates checked against photos. The roof, its masts and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/principality-stadium.md',
  sport: 'rugby',
  field: { length: 112, width: 70 }, // Calculated: 111.6 m long on the map; 70 m is the widest pitch the laws allow
  goalLabels: { plusX: 'North posts', minusX: 'South posts' },
  northTurn: 0.178, // Calculated: the pitch points 26° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: null,
    lights: [ // Estimated from photos that show rows of lights under the roof
      { position: [35, 45, 55], weight: 1 },
      { position: [35, 45, -55], weight: 1 },
      { position: [-35, 45, 55], weight: 1 },
      { position: [-35, 45, -55], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    level('Lower', 0, 44, { rows: 29, baseHeight: 1, rise: 0.33, sectionFill: 0.862, underside: 'ground' }),
    level('Middle', 18.5, 48, { rows: 16, baseHeight: 13.5, rise: 0.48, sectionFill: 0.895, underside: 'slab' }),
    // The north stand has two levels, so the upper one covers three sides.
    level('Upper', 25.5, 44, { rows: 40, baseHeight: 22.5, rise: 0.6, sectionFill: 0.915, underside: 'slab' }, { from: 0.37, to: 1.13 }),
  ],
  defaultFov: 60,
  obstacles: [], // The size and position of the screens were not found.
}
