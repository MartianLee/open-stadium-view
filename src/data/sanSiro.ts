import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: a margin of about 9 m around the pitch and wide corners.
const front: PlanSpec = { kind: 'roundedRect', halfX: 61.5, halfZ: 43, cornerRadius: 22 }
const seats = { rowDepth: 0.7, seating: { kind: 'pitch' as const, pitch: 0.47 } } // Estimated

export const sanSiro: StadiumSpec = {
  id: 'san-siro',
  name: 'San Siro (Stadio Giuseppe Meazza)',
  country: 'Italy',
  note: 'A simplified model. The seat count of each of the three rings is public; rows, angles and distances are estimates that follow photos and a map. The roof, the towers and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/san-siro.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.309, // Calculated: the pitch points 21° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, under the roof
      { position: [45, 50, 38], weight: 1 },
      { position: [45, 50, -38], weight: 1 },
      { position: [-45, 50, 38], weight: 1 },
      { position: [-45, 50, -38], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that each ring reaches its confirmed number of seats.
    level(front, 'First', 44, 0, { ...seats, rows: 31, baseHeight: 1.5, rise: 0.3 }),
    level(front, 'Second', 44, 18.5, { ...seats, rows: 31, baseHeight: 14, rise: 0.42, underside: 'slab' }),
    // The third ring stands over both ends and the west side only. -Z is west.
    level(front, 'Third', 32, 36, { ...seats, rows: 19, baseHeight: 31, rise: 0.56, arc: { from: 0.135, to: 0.865 }, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}
