import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const CENTER = 400 * FOOT // Confirmed
const POLE = 354 * FOOT * Math.SQRT1_2 // Average of the confirmed 355 ft in left and 353 ft in right field, split along both axes
// The outfield is an oval through center field and both poles. How round it is, is an estimate.
const RADIUS_X = 60
const HOME_X = RADIUS_X - CENTER
const RADIUS_Z = POLE / Math.sqrt(1 - ((HOME_X + POLE) / RADIUS_X) ** 2)
const FOUL_WIDTH = 15 // Estimated for the area behind home plate. The real foul ground is narrower along the lines, which the model cannot show.
const BACKSTOP = 55 * FOOT // Confirmed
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
const seats = { rowDepth: 0.76, sectionFill: 0.92, seating: { kind: 'pitch' as const, pitch: 0.46 } } // Estimated

export const wrigleyField: StadiumSpec = {
  id: 'wrigley-field',
  name: 'Wrigley Field',
  country: 'United States',
  note: 'A simplified model. The seat count, the fence distances and the height of the wall are public; the levels follow photos, and rows, angles and distances are estimates. The pillars that hold the upper deck and really block some seats, the roof, the scoreboard and the rooftops across the street are left out. The real view from a seat may differ.',
  research: 'docs/venues/wrigley-field.md',
  sport: 'baseball',
  field: { length: RADIUS_X * 2, width: RADIUS_Z * 2 }, // Calculated
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, backstop: BACKSTOP, fenceHeight: 11.5 * FOOT }, // Confirmed fence
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.364, // Calculated: the stands behind home plate show center field at 41° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, on the roof as in photos
      { position: [45, 42, 95], weight: 1 },
      { position: [45, 42, -95], weight: 1 },
      { position: [-45, 42, 95], weight: 1 },
      { position: [-45, 42, -95], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that all parts together reach the confirmed seat count.
    level(infield, 'Box', 36, 0, { ...seats, rows: 26, baseHeight: 0.6, rise: 0.18, arc: { from: 0.5, to: 1 } }),
    level(infield, 'Terrace', 36, 19.8, { ...seats, rows: 17, baseHeight: 6, rise: 0.3, arc: { from: 0.5, to: 1 } }),
    level(infield, 'Upper', 36, 21, { ...seats, rows: 16, baseHeight: 14.5, rise: 0.48, arc: { from: 0.5, to: 1 }, underside: 'slab' }),
    // Seen from home plate, right field is on the +Z side.
    level(outfield, 'Bleachers', 21, 0, { ...seats, rows: 15, baseHeight: 3.6, rise: 0.4, arc: { from: 0.015, to: 0.485 } }),
    level(outfield, 'Center', 6, 12.5, { ...seats, rows: 14, baseHeight: 10, rise: 0.45, arc: { from: 0.19, to: 0.31 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
