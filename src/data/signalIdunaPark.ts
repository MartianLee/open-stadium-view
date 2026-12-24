import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: straight stands close to the pitch with tight corners.
const front: PlanSpec = { kind: 'roundedRect', halfX: 59, halfZ: 39, cornerRadius: 4 }
const seats = { rowDepth: 0.75, sectionFill: 0.92, seating: { kind: 'pitch' as const, pitch: 0.47 } } // Estimated
// North, east and west, up to the south corners. The numbers differ because the corners of the upper level are longer.
const lowerSides = { from: -0.148, to: 0.648 }
const upperSides = { from: -0.142, to: 0.642 }

export const signalIdunaPark: StadiumSpec = {
  id: 'signal-iduna-park',
  name: 'Signal Iduna Park (Westfalenstadion)',
  country: 'Germany',
  note: 'A simplified model for league matches. The seat count and the 24,454 standing places of the south stand are public; rows, angles and distances are estimates that follow photos and a map. Every standing place is drawn as a seat. The roof, the barriers of the south stand and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/signal-iduna-park.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.228, // Calculated: the pitch points 8° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, along the edge of the roof
      { position: [48, 40, 36], weight: 1 },
      { position: [48, 40, -36], weight: 1 },
      { position: [-48, 40, 36], weight: 1 },
      { position: [-48, 40, -36], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that all stands together reach the confirmed total.
    level(front, 'Lower', 40, 0, { ...seats, rows: 34, baseHeight: 1, rise: 0.35, arc: lowerSides }),
    level(front, 'Upper', 40, 24, { ...seats, rows: 36, baseHeight: 16, rise: 0.5, arc: upperSides, underside: 'slab' }),
    // One level of standing places up to the roof, as in photos. -X is south.
    level(front, 'South', 14, 0, { rows: 105, rowDepth: 0.52, baseHeight: 1, rise: 0.33, eyeHeight: 1.6, seating: { kind: 'pitch', pitch: 0.41 }, arc: { from: 0.652, to: 0.848 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
