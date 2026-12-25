import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated from the map: the stands begin 41 m from the middle on the west side and 59 m at the ends. The corner radius is an estimate.
const front: PlanSpec = { kind: 'roundedRect', halfX: 57.6, halfZ: 40, cornerRadius: 8 }
const palcos: PlanSpec = { kind: 'roundedRect', halfX: 58, halfZ: 37, cornerRadius: 1 }
const stand = { rowDepth: 0.6, seating: { kind: 'pitch' as const, pitch: 0.405 }, arc: { from: 0.166, to: 0.834 } } // Estimated
const boxes = { sectionFill: 0.8, arc: { from: -0.145, to: 0.145 } }

export const bombonera: StadiumSpec = {
  id: 'la-bombonera',
  name: 'La Bombonera',
  country: 'Argentina',
  note: 'A simplified model. The capacity, the pitch and the three stacked levels are public; the place of the stands is measured on a map, and rows, angles and distances are estimates checked against photos. Standing places are drawn as seats. The fences, the scoreboard and the pillars of the boxes are left out. The real view from a seat may differ.',
  research: 'docs/venues/la-bombonera.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.176, // Calculated: the pitch points 26° west of north on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated
      { position: [48, 42, 46], weight: 1 },
      { position: [48, 42, -46], weight: 1 },
      { position: [-48, 42, 46], weight: 1 },
      { position: [-48, 42, -46], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that all levels together reach the confirmed capacity. They follow the horseshoe on the map.
    level(front, 'Lower', 44, 0, { ...stand, rows: 28, baseHeight: 1.2, rise: 0.31 }),
    level(front, 'Middle', 44, 12, { ...stand, rows: 24, baseHeight: 12, rise: 0.48, underside: 'slab' }),
    level(front, 'Upper', 44, 20, { ...stand, rows: 28, baseHeight: 25, rise: 0.62, underside: 'slab' }),
    // The steep, flat stand of boxes on the east side.
    level(palcos, 'PalcosA', 16, 0, { ...boxes, rows: 4, baseHeight: 1, rise: 0.4 }),
    level(palcos, 'PalcosB', 16, 2.4, { ...boxes, rows: 2, baseHeight: 7, rise: 0.4, underside: 'slab' }),
    level(palcos, 'PalcosC', 16, 3.4, { ...boxes, rows: 2, baseHeight: 11, rise: 0.4, underside: 'slab' }),
    level(palcos, 'PalcosD', 16, 4.4, { ...boxes, rows: 2, baseHeight: 15, rise: 0.4, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}
