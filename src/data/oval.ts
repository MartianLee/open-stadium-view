import type { StadiumSpec } from '../domain/types'

export const oval: StadiumSpec = {
  id: 'oval',
  name: '가상 타원 경기장',
  note: '자체 파라미터로 만든 가상의 경기장입니다.',
  research: null,
  sport: 'football',
  field: { length: 105, width: 68 },
  goalLabels: { plusX: '동쪽 골대', minusX: '서쪽 골대' },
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
    note: '조명 위치와 밝기는 가정값입니다.',
  },
  tiers: [
    {
      id: 'main',
      plan: { kind: 'ellipse', radiusX: 80, radiusZ: 54 },
      // A구역의 가운데가 +Z에 오도록 반 구역만큼 앞에서 시작한다.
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
