import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const CENTER = 400 * FOOT // Confirmed
const POLE = 330 * FOOT * Math.SQRT1_2 // Confirmed distance, split along both axes
const RADIUS = ((CENTER - POLE) ** 2 + POLE ** 2) / (2 * (CENTER - POLE)) // Calculated, the circle through both poles and center
const HOME_X = RADIUS - CENTER
const FOUL_WIDTH = 20 // Estimated for the infield. The real foul ground narrows toward the poles, which the model cannot show.
const BACKSTOP = 16.8 // Estimated, 55 ft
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
const seats = { sectionFill: 0.92, seating: { kind: 'pitch' as const, pitch: 0.48 } } // Estimated

export const dodgerStadium: StadiumSpec = {
  id: 'dodger-stadium',
  name: 'Dodger Stadium',
  country: 'United States',
  note: 'A simplified model. The fence distances and the seat count are public; the decks follow photos, and their rows, angles and distances are estimates. The roofs of the pavilions, the suites and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/dodger-stadium.md',
  sport: 'baseball',
  field: { length: RADIUS * 2, width: RADIUS * 2 }, // Calculated
  diamond: { homeX: HOME_X, foulWidth: FOUL_WIDTH, backstop: BACKSTOP, fenceHeight: 2.4 }, // Fence height estimated
  goalLabels: { plusX: 'Center field', minusX: 'Home plate' },
  northTurn: 0.322, // Calculated: the pavilions beyond the outfield show center field at 26° from north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated from photos: tall banks beyond the outfield and on the upper deck
      { position: [95, 45, 45], weight: 1 },
      { position: [95, 45, -45], weight: 1 },
      { position: [-45, 50, 95], weight: 1 },
      { position: [-45, 50, -95], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that all decks together reach the confirmed seat count. Each deck is shorter than the one below.
    level(infield, 'Field', 40, 0, { ...seats, rows: 31, baseHeight: 0.8, rise: 0.2, arc: { from: 0.496, to: 1.004 } }),
    level(infield, 'Loge', 36, 19, { ...seats, rows: 17, baseHeight: 9.5, rise: 0.36, arc: { from: 0.49, to: 1.01 }, underside: 'slab' }),
    level(infield, 'Club', 36, 29, { ...seats, rows: 5, baseHeight: 17.5, rise: 0.45, arc: { from: 0.5, to: 1 }, underside: 'slab' }),
    level(infield, 'Reserve', 36, 30, { ...seats, rows: 24, baseHeight: 22, rise: 0.5, arc: { from: 0.5, to: 1 }, underside: 'slab' }),
    level(infield, 'Top', 16, 45.5, { ...seats, rows: 12, baseHeight: 36, rise: 0.58, arc: { from: 0.62, to: 0.88 }, underside: 'slab' }),
    // Seen from home plate, right field is on the +Z side.
    level(outfield, 'Left', 8, 0, { ...seats, rows: 28, baseHeight: 2.6, rise: 0.4, arc: { from: 0.285, to: 0.455 } }),
    level(outfield, 'Right', 8, 0, { ...seats, rows: 28, baseHeight: 2.6, rise: 0.4, arc: { from: 0.045, to: 0.215 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}
