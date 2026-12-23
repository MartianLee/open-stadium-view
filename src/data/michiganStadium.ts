import type { Obstacle, StadiumSpec } from '../domain/types'

const field = { length: 109.728, width: 48.768 } // Confirmed, 360 × 160 ft with both end zones

function videoBoard(id: string, x: number): Obstacle {
  // 152 × 55 ft confirmed; thickness, height above the field and distance from the end line estimated
  return { id, kind: 'scoreboard', center: [x, 34, 0], size: [1, 17, 46] }
}

export const michiganStadium: StadiumSpec = {
  id: 'michigan-stadium',
  name: 'Michigan Stadium',
  country: 'United States',
  note: 'A simplified single bowl built from public figures and estimates. The club and suite buildings on the east and west sides are left out. The real view from a seat may differ.',
  research: 'docs/venues/michigan-stadium.md',
  sport: 'americanFootball',
  field,
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25, // Confirmed that the end zones are north and south
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Confirmed by the manufacturer
    fixtureCount: 288, // Confirmed by the manufacturer
    lights: [ // Estimated
      { position: [45, 45, 105], weight: 1 },
      { position: [45, 45, -105], weight: 1 },
      { position: [-45, 45, 105], weight: 1 },
      { position: [-45, 45, -105], weight: 1 },
    ],
    note: 'The 288 lights and 1,700 lux are figures from the manufacturer; the light positions are estimates.',
  },
  tiers: [
    {
      id: 'bowl',
      plan: {
        kind: 'roundedRect',
        halfX: field.length / 2 + 9.5, // Estimated setback
        halfZ: field.width / 2 + 13.5, // Estimated setback
        cornerRadius: 18, // Estimated
      },
      arc: { from: 0, to: 1 },
      // 44 sections confirmed. Our own names, because where the official numbers start is unconfirmed.
      sections: Array.from({ length: 44 }, (_, i) => `S${i + 1}`),
      sectionFill: 0.94, // Estimated, fitted to the confirmed capacity
      seating: { kind: 'pitch', pitch: 0.457 }, // Estimated, 18 in per person on a bench
      rows: 92, // Estimated
      rowDepth: 0.7, // Estimated from the documented outline of the original bowl
      baseHeight: 1, // Estimated
      rise: 0.212, // Estimated, 50 ft over 72 rows
      eyeHeight: 1.2, // Estimated
      underside: 'ground',
    },
  ],
  defaultFov: 60,
  obstacles: [videoBoard('north', 134), videoBoard('south', -134)],
}
