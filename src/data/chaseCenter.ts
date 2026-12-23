import { planPerimeter } from '../domain/plan'
import type { PlanSpec, StadiumSpec } from '../domain/types'

// Offset outward from the estimated baseline in section 4.1 of the research document to the first row's eye position.
function plan(d0: number): PlanSpec {
  return { kind: 'roundedRect', halfX: 17.2 + d0, halfZ: 9.6 + d0, cornerRadius: 2 + d0 }
}

// The positions of the official numbers are unclear, so use our own names: level name plus a serial number.
function ring(name: string, count: number, d0: number) {
  return {
    plan: plan(d0),
    arc: { from: 0, to: 1 },
    sections: Array.from({ length: count }, (_, i) => name + (i + 1)),
    eyeHeight: 1.2, // Estimated
  }
}

// Calculated: subtract a 1.2 m aisle (estimated) from the average section length over all rows, then apply the openness ratio.
function generalSeats(
  name: string,
  count: number,
  d0: number,
  rows: number,
  rowDepth: number,
  openness: number,
) {
  const averageLength = planPerimeter(plan(d0 + (rows - 1) * rowDepth / 2)) / count
  return {
    ...ring(name, count, d0),
    rows,
    rowDepth,
    sectionFill: (1 - 1.2 / averageLength) * openness,
    underside: 'ground' as const,
  }
}

// Calculated: set the first-row seat pitch to 0.60 m (estimated) in every room.
function rooms(name: string, count: number, d0: number, seatsPerRow: number) {
  const tier = ring(name, count, d0)
  return {
    ...tier,
    sectionFill: (seatsPerRow * 0.6 * count) / planPerimeter(tier.plan),
    seating: { kind: 'fixed' as const, seatsPerRow },
    underside: 'slab' as const,
  }
}

const standardPitch = 0.51 // Estimated, regular seat pitch in the lower and upper levels

export const chaseCenter: StadiumSpec = {
  id: 'chase-center',
  name: 'Chase Center',
  country: 'United States',
  note: 'A simplified model built from public figures and estimates; the real view from a seat may differ. The 12 m scoreboard bottom height is an estimate, and verdicts for upper seats could change if the real one hangs lower.',
  research: 'docs/venues/chase-center.md',
  sport: 'basketball',
  field: { length: 28.651, width: 15.24 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25,
  lighting: {
    indoor: {
      seatingLux: 1200, // Estimated; only the existence of a separate seating zone is confirmed
      grid: { length: 84.4, width: 54.9, height: 29.4 }, // Confirmed, 277 × 180 ft and 96 ft 6 in. Estimated that the long side runs along X
    },
    horizontalLux: 2150, // Estimated, 200 fc from another arena guaranteed to meet NBA standards
    fixtureCount: null,
    lights: [ // Estimated, assuming they hang at the confirmed grid height
      { position: [15, 29.4, 15], weight: 1 },
      { position: [15, 29.4, -15], weight: 1 },
      { position: [-15, 29.4, 15], weight: 1 },
      { position: [-15, 29.4, -15], weight: 1 },
    ],
    note: 'Lighting the court and seating separately is documented publicly; light positions and brightness are estimates.',
  },
  // Section counts, start distances, row counts, row depths, openness, pitches and profiles from 4.2 are estimates unless noted.
  tiers: [
    {
      id: 'F',
      ...generalSeats('Courtside', 4, 0, 3, 0.9, 0.6),
      seating: { kind: 'pitch', pitch: 0.56 },
      baseHeight: 0,
      rise: 0.2,
    },
    {
      id: 'L1',
      ...generalSeats('Front', 22, 3, 13, 0.86, 0.95),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 0.8,
      rise: 0.36,
    },
    {
      id: 'L2',
      ...generalSeats('Lower', 24, 14.4, 22, 0.84, 0.96),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 5.54,
      rise: 0.42,
    },
    {
      id: 'S',
      ...rooms('Suite', 44, 30, 8), // 44 rooms confirmed; the calculated 16 seats per room are split into two rows
      rows: 2,
      rowDepth: 0.95,
      baseHeight: 16.8,
      rise: 0.45,
    },
    {
      id: 'B',
      ...rooms('Box', 60, 32, 4), // Confirmed, 60 rooms × 4 seats
      rows: 1,
      rowDepth: 1,
      baseHeight: 18.2,
      rise: 0,
    },
    {
      id: 'U',
      ...generalSeats('Upper', 25, 33, 11, 0.84, 0.78),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 19.5,
      rise: 0.58,
    },
  ],
  defaultFov: 60, // Same display setting as the example
  // Panel sizes confirmed; centering them on the box sides is estimated
  screens: {
    obstacleId: 'SB-body',
    side: { width: 17.49, height: 10.59 },
    end: { width: 8.34, height: 10.59 },
  },
  obstacles: [
    // Panel sizes are confirmed, but the 12 m bottom height and the two-box shape are estimates.
    { id: 'SB-body', kind: 'scoreboard', center: [0, 17.97, 0], size: [20.3, 11.93, 11.1] },
    // 25.22 m maximum width and 2.60 m ring height confirmed, 16.05 m depth estimated
    { id: 'SB-halo', kind: 'scoreboard', center: [0, 25.23, 0], size: [25.22, 2.6, 16.05] },
  ],
}
