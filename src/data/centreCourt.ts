import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: grass margins around the court and cut corners.
const front: PlanSpec = { kind: 'chamferedRect', halfX: 20, halfZ: 12.5, chamfer: 4 }
const seating = { kind: 'pitch' as const, pitch: 0.52 } // Estimated

export const centreCourt: StadiumSpec = {
  id: 'centre-court',
  name: 'Wimbledon Centre Court',
  country: 'United Kingdom',
  note: 'A simplified model with the roof open. The seat count, the court and the height of the roof are public; the plan follows an aerial photo, and rows, angles and distances are estimates. The roof, the Royal Box and the scoreboards are left out. The real view from a seat may differ.',
  research: 'docs/venues/centre-court.md',
  sport: 'tennis',
  field: { length: 23.77, width: 10.97 }, // Confirmed, doubles court
  courtSurface: 'grass',
  goalLabels: { plusX: 'North baseline', minusX: 'South baseline' },
  northTurn: 0.175, // Calculated: the court points 27° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 3000, // Confirmed: the maker of the 2009 system said just over 3,000 lux
    fixtureCount: null,
    lights: [ // Estimated, on the frame of the roof
      { position: [16, 16, 12], weight: 1 },
      { position: [16, 16, -12], weight: 1 },
      { position: [-16, 16, 12], weight: 1 },
      { position: [-16, 16, -12], weight: 1 },
    ],
    note: 'The lights hang from the roof, whose height is public. The 3,000 lux on the court comes from the maker of the lights installed in 2009. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that both levels together reach the confirmed seat count below the roof.
    level(front, 'Lower', 28, 0, { rows: 19, baseHeight: 0.8, rise: 0.22, seating }),
    level(front, 'Upper', 36, 16.5, { rows: 21, baseHeight: 5.4, rise: 0.4, seating }),
  ],
  defaultFov: 60,
  obstacles: [],
}
