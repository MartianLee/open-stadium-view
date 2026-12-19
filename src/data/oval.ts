import type { StadiumSpec } from '../domain/types'

export const oval: StadiumSpec = {
  id: 'oval',
  field: { length: 105, width: 68 },
  stands: {
    radiusX: 80,
    radiusZ: 54,
    sections: 16,
    rows: 8,
    seatsPerRow: 11,
    rowDepth: 0.85,
    baseHeight: 1,
    rise: 0.4,
    eyeHeight: 1.2,
  },
  defaultFov: 60,
  obstacles: [
    { id: 'P1', kind: 'pillar', center: [0, 3, 50], size: [0.6, 6, 0.6] },
    { id: 'R1', kind: 'rail', center: [0, 2.1, 52], size: [16, 0.08, 0.08] },
  ],
}
