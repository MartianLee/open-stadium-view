import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const CENTER = 390 * FOOT // Confirmed
const POLE = 306 * FOOT * Math.SQRT1_2 // Average of the confirmed 310 ft in left and 302 ft in right field, split along both axes
const RADIUS = ((CENTER - POLE) ** 2 + POLE ** 2) / (2 * (CENTER - POLE)) // Calculated, the circle through both poles and center
const HOME_X = RADIUS - CENTER
const FOUL_WIDTH = 15 // Estimated for the area behind home plate. The real foul ground is narrower along the lines, which the model cannot show.
const BACKSTOP = 60 * FOOT // Confirmed
const SETBACK = 1 // Estimated, from the edge of the field to the first row
const WALL = 37.167 * FOOT // Confirmed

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
const seats = { sectionFill: 0.92, seating: { kind: 'pitch' as const, pitch: 0.47 } } // Estimated

export const fenwayPark: StadiumSpec = {
  id: 'fenway-park',
  name: 'Fenway Park',
  country: 'United States',
  note: 'A simplified model. The seat counts, the size of the left-field wall and the fence distances are public; the model is symmetric, so both poles are as far away as the average of left and right field. Rows, angles and distances are estimates. The pillars that hold the roof and really block some seats are left out. The real view from a seat may differ.',
  research: 'docs/venues/fenway-park.md',
  sport: 'baseball',
  field: { length: RADIUS * 2, width: RADIUS * 2 }, // Calculated
  diamond: {
    homeX: HOME_X,
    foulWidth: FOUL_WIDTH,
    backstop: BACKSTOP,
    fenceHeight: 1.5, // Confirmed 5 ft at the bullpens. Center field has 17 ft
    leftWall: { height: WALL, length: 228 * FOOT }, // Confirmed
  },
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.375, // Calculated: the left-field wall runs from west to east on the map, so center field is about 45° east of north
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, towers as in photos
      { position: [45, 45, 95], weight: 1 },
      { position: [45, 45, -95], weight: 1 },
      { position: [-45, 45, 95], weight: 1 },
      { position: [-45, 45, -95], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that each part reaches the number of seats the club gives.
    level(infield, 'Box', 36, 0, { ...seats, rows: 30, baseHeight: 0.6, rise: 0.17, arc: { from: 0.5, to: 1 } }),
    level(infield, 'Grandstand', 36, 25, { ...seats, rows: 15, baseHeight: 6.2, rise: 0.3, arc: { from: 0.5, to: 1 } }),
    level(infield, 'Pavilion', 30, 33, { ...seats, rows: 10, baseHeight: 15, rise: 0.5, arc: { from: 0.53, to: 0.97 }, underside: 'slab' }),
    // Seen from home plate, right field is on the +Z side.
    level(outfield, 'RightCorner', 5, 0, { ...seats, rows: 34, baseHeight: 0.6, rise: 0.25, arc: { from: 0.004, to: 0.085 } }),
    // Ends before the left pole, because the seats on the wall would hide center field from the last seats.
    level(outfield, 'LeftCorner', 1, 0, { ...seats, rows: 31, baseHeight: 0.6, rise: 0.25, arc: { from: 0.482, to: 0.496 } }),
    level(outfield, 'Bleachers', 8, 0, { ...seats, rows: 40, baseHeight: 1.8, rise: 0.3, arc: { from: 0.095, to: 0.25 } }),
    level(outfield, 'Monster', 6, 0, { ...seats, rows: 3, baseHeight: WALL, rise: 0.6, arc: { from: 0.302, to: 0.45 }, seating: { kind: 'pitch', pitch: 0.66 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
