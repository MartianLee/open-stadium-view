import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const FOOT = 0.3048
const GRID_HEIGHT = 30 // Estimated

// Estimated: the first row a little more than 1 m outside the boards of the rink.
const front: PlanSpec = { kind: 'roundedRect', halfX: 100 * FOOT + 1.2, halfZ: 42.5 * FOOT + 1.2, cornerRadius: 28 * FOOT + 1.2 }

export const scotiabankArena: StadiumSpec = {
  id: 'scotiabank-arena',
  name: 'Scotiabank Arena',
  country: 'Canada',
  note: 'A simplified model. The rink and the seat count are public; the two bowls follow photos, and rows, angles and distances are estimates. The size of the scoreboard was not found, so it is left out, as are the suites and the glass around the rink. The real view from a seat may differ.',
  research: 'docs/venues/scotiabank-arena.md',
  sport: 'iceHockey',
  field: { length: 200 * FOOT, width: 85 * FOOT }, // Confirmed
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 500, // Estimated
      grid: { length: 80, width: 50, height: GRID_HEIGHT }, // Estimated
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
  tiers: [
    // Rows are estimated so that both bowls together reach the confirmed seat count.
    level(front, 'Lower', 30, 0, { rows: 24, baseHeight: 0.6, rise: 0.36 }),
    level(front, 'Upper', 36, 23, { rows: 15, baseHeight: 14.5, rise: 0.6 }),
  ],
  defaultFov: 60,
  obstacles: [],
}
