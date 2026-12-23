import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: a wide margin around the pitch and strongly curved corners.
const front: PlanSpec = { kind: 'roundedRect', halfX: 65, halfZ: 47, cornerRadius: 32 }

export const azteca: StadiumSpec = {
  id: 'estadio-azteca',
  name: 'Estadio Azteca',
  country: 'Mexico',
  note: 'A simplified model. The seat count is public and the outer outline is measured on a map; the levels follow photos, and rows, angles and distances are estimates. The roof, most of the boxes and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/estadio-azteca.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.267, // Calculated: the pitch points 6° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: null,
    lights: [ // Estimated, under the edge of the roof
      { position: [45, 52, 40], weight: 1 },
      { position: [45, 52, -40], weight: 1 },
      { position: [-45, 52, 40], weight: 1 },
      { position: [-45, 52, -40], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    // A shallow lower level, bands of boxes and one deep upper level, as in photos.
    level(front, 'Lower', 44, 0, { rows: 30, baseHeight: 1.8, rise: 0.28 }),
    level(front, 'Box', 60, 22, { rows: 4, baseHeight: 14, rise: 0.45, sectionFill: 0.8, underside: 'slab' }),
    level(front, 'Upper', 60, 24, { rows: 51, baseHeight: 19, rise: 0.5, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}
