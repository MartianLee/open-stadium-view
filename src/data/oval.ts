import type { StadiumSpec } from '../domain/types'

export const oval: StadiumSpec = {
  id: 'oval',
  name: 'Fictional Oval Stadium',
  country: null,
  note: 'A fictional stadium built from made-up parameters.',
  research: null,
  sport: 'football',
  field: { length: 105, width: 68 },
  goalLabels: { plusX: 'East goal', minusX: 'West goal' },
  northTurn: 0.5,
  lighting: {
    indoor: null,
    horizontalLux: 1500,
    fixtureCount: null,
    lights: [
      { position: [60, 30, 40], weight: 1 },
      { position: [60, 30, -40], weight: 1 },
      { position: [-60, 30, 40], weight: 1 },
      { position: [-60, 30, -40], weight: 1 },
    ],
    note: 'Light positions and brightness are assumptions.',
  },
  tiers: [
    {
      id: 'main',
      plan: { kind: 'ellipse', radiusX: 80, radiusZ: 54 },
      // Start half a section early so the middle of section A lies on +Z.
      arc: { from: -1 / 32, to: 31 / 32 },
      sections: [...'ABCDEFGHIJKLMNOP'],
      sectionFill: 0.9,
      seating: { kind: 'fixed', seatsPerRow: 11 },
      rows: 8,
      rowDepth: 0.85,
      baseHeight: 1,
      rise: 0.4,
      eyeHeight: 1.2,
      underside: 'ground',
    },
  ],
  defaultFov: 60,
  obstacles: [
    { id: 'P1', kind: 'pillar', center: [0, 3, 50], size: [0.6, 6, 0.6] },
    { id: 'R1', kind: 'rail', center: [0, 2.1, 52], size: [16, 0.08, 0.08] },
  ],
}
