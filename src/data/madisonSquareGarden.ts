import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const GRID_HEIGHT = 28 // Estimated
const SCREEN = { width: 28 * FOOT, height: 15.7 * FOOT } // Confirmed
const SCREEN_BOTTOM = 12 // Estimated

// Estimated: the floor seats, and the lower bowl behind the boards of the ice rink used in the same hall.
const floor: PlanSpec = { kind: 'roundedRect', halfX: 17.2, halfZ: 10.2, cornerRadius: 2 }
const bowl: PlanSpec = { kind: 'roundedRect', halfX: 31, halfZ: 14.5, cornerRadius: 9 }

export const madisonSquareGarden: StadiumSpec = {
  id: 'madison-square-garden',
  name: 'Madison Square Garden',
  country: 'United States',
  note: 'A simplified model. The court, the seat count and the size of the screens are public; the levels follow photos, and rows, angles and the 12 m of clearance under the scoreboard are estimates. The suites, the bridges under the ceiling and the seats on them are left out. The real view from a seat may differ.',
  research: 'docs/venues/madison-square-garden.md',
  sport: 'basketball',
  field: { length: 28.651, width: 15.24 }, // Confirmed, NBA court
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 500, // Estimated, darker than the court as in photos
      grid: { length: 80, width: 60, height: GRID_HEIGHT }, // Estimated
    },
    horizontalLux: 2150, // Estimated, the same as Chase Center
    fixtureCount: null,
    lights: [ // Estimated
      { position: [14, GRID_HEIGHT, 14], weight: 1 },
      { position: [14, GRID_HEIGHT, -14], weight: 1 },
      { position: [-14, GRID_HEIGHT, 14], weight: 1 },
      { position: [-14, GRID_HEIGHT, -14], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness of the court and the stands and the height of the lights are estimates.',
  },
  tiers: [
    // Rows are estimated so that the levels together reach the confirmed seat count.
    level(floor, 'Floor', 8, 0, { rows: 4, rowDepth: 0.9, baseHeight: 0, rise: 0.15, sectionFill: 0.7 }),
    level(bowl, 'Lower', 28, 0, { rows: 23, baseHeight: 1, rise: 0.36 }),
    level(bowl, 'Upper', 32, 21, { rows: 17, baseHeight: 13.5, rise: 0.62 }),
  ],
  defaultFov: 60,
  screens: { obstacleId: 'SB-body', side: SCREEN, end: SCREEN },
  obstacles: [
    {
      id: 'SB-body',
      kind: 'scoreboard',
      center: [0, SCREEN_BOTTOM + SCREEN.height / 2, 0],
      size: [SCREEN.width, SCREEN.height, SCREEN.width],
    },
  ],
}
