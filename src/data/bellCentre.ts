import type { StadiumSpec, TierSpec } from '../domain/types'

const FOOT = 0.3048
const GRID_HEIGHT = 30 // Estimated
const SCREEN_HEIGHT = 21 * FOOT
const SCREEN_BOTTOM = 13 // Estimated

/** One level that runs all the way around the rink, starting this far outside the boards. */
function level(
  id: string,
  name: string,
  sections: number,
  start: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise' | 'rowDepth' | 'sectionFill' | 'seating' | 'underside'>,
): TierSpec {
  const d = start + profile.rowDepth / 2 // The eye is in the middle of the row.
  return {
    id,
    plan: { kind: 'roundedRect', halfX: 100 * FOOT + d, halfZ: 42.5 * FOOT + d, cornerRadius: 28 * FOOT + d },
    arc: { from: 0, to: 1 },
    // Our own names: a level and a serial number. Official section numbers differ.
    sections: Array.from({ length: sections }, (_, i) => name + (i + 1)),
    eyeHeight: 1.2, // Estimated
    ...profile,
  }
}

export const bellCentre: StadiumSpec = {
  id: 'bell-centre',
  name: 'Bell Centre',
  country: 'Canada',
  note: 'A simplified model. The rink, the seat count and the size of the screens are public; rows, angles and the 13 m of clearance under the scoreboard are estimates. The boxes, the press gondola and the glass around the rink are left out. The real view from a seat may differ.',
  research: 'docs/venues/bell-centre.md',
  sport: 'iceHockey',
  field: { length: 200 * FOOT, width: 85 * FOOT }, // Confirmed
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' }, // The names used for the two ends were not found
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 500, // Estimated; photos show the stands much darker than the ice
      grid: { length: 80, width: 46, height: GRID_HEIGHT }, // Estimated
    },
    horizontalLux: 2150, // Estimated, the same as Chase Center
    fixtureCount: null,
    lights: [ // Estimated
      { position: [18, GRID_HEIGHT, 14], weight: 1 },
      { position: [18, GRID_HEIGHT, -14], weight: 1 },
      { position: [-18, GRID_HEIGHT, 14], weight: 1 },
      { position: [-18, GRID_HEIGHT, -14], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness of the ice and the stands and the height of the lights are estimates.',
  },
  // The three levels are confirmed. Rows, heights, distances and the share of aisles are estimates fitted to the seat count.
  tiers: [
    level('100', 'Red', 26, 1.2, {
      rows: 23, rowDepth: 0.82, baseHeight: 0.6, rise: 0.4, sectionFill: 0.9,
      seating: { kind: 'pitch', pitch: 0.5 }, underside: 'ground',
    }),
    level('200', 'Club', 36, 18.5, {
      rows: 5, rowDepth: 0.9, baseHeight: 12, rise: 0.62, sectionFill: 0.88,
      seating: { kind: 'pitch', pitch: 0.55 }, underside: 'slab',
    }),
    level('300', 'Upper', 36, 23.5, {
      rows: 16, rowDepth: 0.8, baseHeight: 16.5, rise: 0.6, sectionFill: 0.88,
      seating: { kind: 'pitch', pitch: 0.5 }, underside: 'slab',
    }),
  ],
  defaultFov: 60,
  // Panel sizes confirmed; centering them on the box sides is estimated
  screens: {
    obstacleId: 'SB-body',
    side: { width: 41 * FOOT, height: SCREEN_HEIGHT },
    end: { width: 32 * FOOT, height: SCREEN_HEIGHT },
  },
  obstacles: [
    {
      id: 'SB-body',
      kind: 'scoreboard',
      center: [0, SCREEN_BOTTOM + SCREEN_HEIGHT / 2, 0],
      size: [41 * FOOT, SCREEN_HEIGHT, 32 * FOOT],
    },
  ],
}
