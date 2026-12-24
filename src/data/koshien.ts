import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const CENTER = 118 // Confirmed
const POLE = 95 * Math.SQRT1_2 // Confirmed distance, split along both axes
const RADIUS = ((CENTER - POLE) ** 2 + POLE ** 2) / (2 * (CENTER - POLE)) // Calculated, the circle through both poles and center
const HOME_X = RADIUS - CENTER
const FOUL_WIDTH = 15 // Calculated, about the average along the lines on the map
const BACKSTOP = 20 // Calculated from the map
const SETBACK = 1 // Estimated, from the edge of the field to the first row

// The 45° corners of an octagon run parallel to the foul lines, and its -X side is the backstop.
const halfX = BACKSTOP - HOME_X + SETBACK
const halfZ = RADIUS + SETBACK
const infield: PlanSpec = {
  kind: 'chamferedRect',
  halfX,
  halfZ,
  chamfer: halfX + halfZ + HOME_X - (FOUL_WIDTH + SETBACK) * Math.SQRT2,
}
const outfield: PlanSpec = { kind: 'ellipse', radiusX: RADIUS + 2, radiusZ: RADIUS + 2 }
// Estimated, so that both parts reach their confirmed numbers of seats
const seats = (pitch: number) => ({ sectionFill: 0.94, seating: { kind: 'pitch' as const, pitch } })

export const koshien: StadiumSpec = {
  id: 'koshien',
  name: 'Hanshin Koshien Stadium',
  country: 'Japan',
  note: 'A simplified model. The seat count, the fence distances and the 50 rows of the infield stand are public; angles, distances and the rows of the outfield are estimates checked against photos and a map. The roof over the infield, its pillars and the scoreboard are left out. The real view from a seat may differ.',
  research: 'docs/venues/koshien.md',
  sport: 'baseball',
  field: { length: RADIUS * 2, width: RADIUS * 2 }, // Calculated
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, backstop: BACKSTOP, fenceHeight: 2.6 }, // Fence height estimated
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.753, // Calculated: center field is 1° west of south on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: 756, // Confirmed, LED lights
    lights: [ // Height confirmed for the four towers, positions estimated
      { position: [60, 44, 90], weight: 1 },
      { position: [60, 44, -90], weight: 1 },
      { position: [-60, 44, 90], weight: 1 },
      { position: [-60, 44, -90], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The 44 m height of the four towers is public, and their positions are estimates.',
  },
  tiers: [
    // The 50 rows and 14.3 m of height were published for the stand of 1929.
    level(infield, 'Infield', 44, 0, { ...seats(0.48), rows: 50, baseHeight: 0.8, rise: 0.285, arc: { from: 0.5, to: 1 } }),
    // The same stand goes on past the foul poles. Seen from home plate, right field is on the +Z side.
    level(outfield, 'AlpsRight', 3, 0, { ...seats(0.48), rows: 50, baseHeight: 2.4, rise: 0.285, arc: { from: 0.004, to: 0.043 } }),
    level(outfield, 'AlpsLeft', 3, 0, { ...seats(0.48), rows: 50, baseHeight: 2.4, rise: 0.285, arc: { from: 0.457, to: 0.496 } }),
    // Rows are estimated so that the outfield reaches its confirmed number of seats.
    level(outfield, 'Outfield', 24, 0, { ...seats(0.435), rows: 40, baseHeight: 2.8, rise: 0.3, arc: { from: 0.045, to: 0.455 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
