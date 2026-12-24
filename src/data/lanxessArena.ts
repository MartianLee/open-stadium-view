import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

const GRID_HEIGHT = 28 // Estimated, below the confirmed 42 m of the hall

// Estimated from a photo: a few meters between the court and the first row.
const front: PlanSpec = { kind: 'roundedRect', halfX: 25, halfZ: 14.5, cornerRadius: 5 }

export const lanxessArena: StadiumSpec = {
  id: 'lanxess-arena',
  name: 'Lanxess Arena',
  country: 'Germany',
  note: 'A simplified model with the handball court of the EHF Final Four. The seat count, the 7,000 seats of the lower level and the height of the hall are public; rows, angles and distances are estimates checked against a photo. The boxes and the scoreboard are left out. The real view from a seat may differ.',
  research: 'docs/venues/lanxess-arena.md',
  sport: 'handball',
  field: { length: 40, width: 20 }, // Confirmed, handball court
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' },
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 500, // Estimated, darker than the court as in a photo
      grid: { length: 90, width: 70, height: GRID_HEIGHT }, // Estimated
    },
    horizontalLux: 1500, // Estimated, the same as KSPO Dome
    fixtureCount: null,
    lights: [ // Estimated
      { position: [14, GRID_HEIGHT, 14], weight: 1 },
      { position: [14, GRID_HEIGHT, -14], weight: 1 },
      { position: [-14, GRID_HEIGHT, 14], weight: 1 },
      { position: [-14, GRID_HEIGHT, -14], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness of the court is the same as at KSPO Dome. The brightness of the stands and the height of the lights are estimates.',
  },
  tiers: [
    // Rows are estimated so that each level reaches its confirmed number of seats.
    level(front, 'Lower', 28, 0, { rows: 20, baseHeight: 0.8, rise: 0.32 }),
    level(front, 'Upper', 36, 18.5, { rows: 23, baseHeight: 12, rise: 0.56 }),
  ],
  defaultFov: 60,
  obstacles: [],
}
