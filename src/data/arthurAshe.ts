import type { PlanSpec, StadiumSpec } from '../domain/types'

// Estimated distances and corners. Only the octagonal shape is confirmed.
function plan(d0: number): PlanSpec {
  return {
    kind: 'chamferedRect',
    halfX: 20 + d0,
    halfZ: 13 + d0,
    chamfer: 5 + (2 - Math.SQRT2) * d0, // Calculated, growth of the corner when moved outward
  }
}

function ring(name: string, count: number, d0: number) {
  return {
    id: name,
    plan: plan(d0),
    arc: { from: 0, to: 1 },
    // The official section numbers are not used, so these are our own names.
    sections: Array.from({ length: count }, (_, i) => name + (i + 1)),
    seating: { kind: 'pitch' as const, pitch: 0.5 }, // Estimated
    eyeHeight: 1.2, // Estimated
    underside: 'ground' as const,
  }
}

export const arthurAshe: StadiumSpec = {
  id: 'arthur-ashe',
  name: 'Arthur Ashe Stadium',
  country: 'United States',
  note: 'A simplified model of the stadium before its 2026 rebuild, built from public figures and estimates. Suites are left out and the roof stays open. The real view from a seat may differ.',
  research: 'docs/venues/arthur-ashe.md',
  sport: 'tennis',
  field: { length: 23.77, width: 10.97 }, // Confirmed, doubles court
  goalLabels: { plusX: 'North baseline', minusX: 'South baseline' },
  northTurn: 0.25, // Estimated; the court runs roughly north to south
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, near the edge of the confirmed 250 × 250 ft roof opening
      { position: [30, 36, 38], weight: 1 },
      { position: [30, 36, -38], weight: 1 },
      { position: [-30, 36, 38], weight: 1 },
      { position: [-30, 36, -38], weight: 1 },
    ],
    note: 'No illuminance is public for this court, so the brightness and light positions are estimates.',
  },
  // Row counts, start distances, heights and angles are estimates fitted to the seat count.
  tiers: [
    { ...ring('Court', 16, 0), rows: 12, rowDepth: 0.85, baseHeight: 1.2, rise: 0.3, sectionFill: 0.83 },
    { ...ring('Loge', 24, 13), rows: 20, rowDepth: 0.85, baseHeight: 9.5, rise: 0.42, sectionFill: 0.9 },
    { ...ring('Prom', 32, 31), rows: 18, rowDepth: 0.8, baseHeight: 20, rise: 0.55, sectionFill: 0.9 },
  ],
  defaultFov: 60,
  obstacles: [], // No public size and position for the scoreboards or rails
}
