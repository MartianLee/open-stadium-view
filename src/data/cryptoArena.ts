import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const GRID_HEIGHT = 30 // Estimated
const SCREEN_HEIGHT = 27 * FOOT // Confirmed
const SCREEN_LENGTH = 15 // Estimated share of the confirmed 170.5 ft around the display
const SCREEN_WIDTH = (170.5 * FOOT) / 2 - SCREEN_LENGTH
const SCREEN_BOTTOM = 15 // Estimated
const LOWER = { width: 18 * FOOT, height: 14 * FOOT } // Confirmed, the bottom display and the four displays around it

// Estimated: the floor seats, and the lower bowl behind the boards of the ice rink used in the same hall.
const floor: PlanSpec = { kind: 'roundedRect', halfX: 17.2, halfZ: 10.2, cornerRadius: 2 }
const bowl: PlanSpec = { kind: 'roundedRect', halfX: 31, halfZ: 14.5, cornerRadius: 9 }

export const cryptoArena: StadiumSpec = {
  id: 'crypto-com-arena',
  name: 'Crypto.com Arena',
  country: 'United States',
  note: 'A simplified model. The seat count, the share of the lower bowl and the size of the displays are public; the levels follow photos, and rows, angles, the box shape of the scoreboard and its height above the court are estimates. The three levels of suites are left out. The real view from a seat may differ.',
  research: 'docs/venues/crypto-com-arena.md',
  sport: 'basketball',
  field: { length: 28.651, width: 15.24 }, // Confirmed, NBA court
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 500, // Estimated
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
    // Rows are estimated so that the lower bowl has two thirds of the confirmed seat count.
    level(floor, 'Floor', 8, 0, { rows: 4, rowDepth: 0.9, baseHeight: 0, rise: 0.15, sectionFill: 0.7 }),
    level(bowl, 'Lower', 32, 0, { rows: 29, baseHeight: 1, rise: 0.33 }),
    level(bowl, 'Upper', 36, 26, { rows: 10, baseHeight: 19, rise: 0.62 }),
  ],
  defaultFov: 60,
  screens: {
    obstacleId: 'SB-body',
    side: { width: SCREEN_LENGTH, height: SCREEN_HEIGHT },
    end: { width: SCREEN_WIDTH, height: SCREEN_HEIGHT },
  },
  obstacles: [
    {
      id: 'SB-body',
      kind: 'scoreboard',
      center: [0, SCREEN_BOTTOM + SCREEN_HEIGHT / 2, 0],
      size: [SCREEN_LENGTH, SCREEN_HEIGHT, SCREEN_WIDTH],
    },
    {
      id: 'SB-lower',
      kind: 'scoreboard',
      center: [0, SCREEN_BOTTOM - LOWER.height / 2, 0],
      size: [LOWER.width, LOWER.height, LOWER.width],
    },
  ],
}
