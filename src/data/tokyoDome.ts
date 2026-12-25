import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const CENTER = 122 // Confirmed
const POLE = 100 * Math.SQRT1_2 // Confirmed distance, split along both axes
// The outfield is an oval through center field and both poles. How round it is, is an estimate.
const RADIUS_X = 65
const HOME_X = RADIUS_X - CENTER
const RADIUS_Z = POLE / Math.sqrt(1 - ((HOME_X + POLE) / RADIUS_X) ** 2)
const FOUL_WIDTH = 15 // Estimated
const BACKSTOP = 18 // Estimated
const GRID_HEIGHT = 50 // Estimated, below the confirmed 61.69 m of the roof
const SETBACK = 1 // Estimated, from the edge of the field to the first row

// The 45° corners of an octagon run parallel to the foul lines, and its -X side is the backstop.
const halfX = BACKSTOP - HOME_X + SETBACK
const halfZ = RADIUS_Z + SETBACK
const infield: PlanSpec = {
  kind: 'chamferedRect',
  halfX,
  halfZ,
  chamfer: halfX + halfZ + HOME_X - (FOUL_WIDTH + SETBACK) * Math.SQRT2,
}
const outfield: PlanSpec = { kind: 'ellipse', radiusX: RADIUS_X + 2, radiusZ: RADIUS_Z + 2 }
const seats = { sectionFill: 0.9, seating: { kind: 'pitch' as const, pitch: 0.46 } } // Estimated

export const tokyoDome: StadiumSpec = {
  id: 'tokyo-dome',
  name: 'Tokyo Dome',
  country: 'Japan',
  note: 'A simplified model. The fence distances, the height of the fence and of the roof and the seat count are public; the levels follow a photo, and rows, angles and distances are estimates. The screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/tokyo-dome.md',
  sport: 'baseball',
  field: { length: RADIUS_X * 2, width: RADIUS_Z * 2 }, // Calculated
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, backstop: BACKSTOP, fenceHeight: 4 }, // Confirmed fence
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 1000, // Estimated
      grid: { length: 150, width: 120, height: GRID_HEIGHT }, // Estimated
    },
    horizontalLux: 3000, // Estimated, borrowed from Gocheok Sky Dome
    fixtureCount: null,
    lights: [ // Estimated
      { position: [40, GRID_HEIGHT, 40], weight: 1 },
      { position: [40, GRID_HEIGHT, -40], weight: 1 },
      { position: [-40, GRID_HEIGHT, 40], weight: 1 },
      { position: [-40, GRID_HEIGHT, -40], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness is borrowed from Gocheok Sky Dome, and the height and position of the lights are estimates.',
  },
  tiers: [
    // Rows are estimated so that all levels together reach the confirmed seat count.
    level(infield, 'Lower', 40, 0, { ...seats, rows: 36, baseHeight: 0.8, rise: 0.27, arc: { from: 0.5, to: 1 } }),
    level(infield, 'Upper', 36, 17, { ...seats, rows: 20, baseHeight: 15, rise: 0.6, arc: { from: 0.5, to: 1 }, underside: 'slab' }),
    // Seen from home plate, right field is on the +Z side.
    level(outfield, 'Outfield', 24, 0, { ...seats, rows: 30, baseHeight: 4.1, rise: 0.36, arc: { from: 0.014, to: 0.486 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
