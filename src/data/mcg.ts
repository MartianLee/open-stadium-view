import type { StadiumSpec } from '../domain/types'

const field = { length: 147.8, width: 172.9 } // Confirmed, cricket boundary. X runs along the pitch.

// Estimated setback of 5 m. Tier starts and profiles are estimates that keep the roofed stand below 45 m.
function tier(name: string, count: number, d0: number) {
  return {
    id: name,
    plan: { kind: 'ellipse' as const, radiusX: field.length / 2 + 5 + d0, radiusZ: field.width / 2 + 5 + d0 },
    arc: { from: 0, to: 1 },
    // Our own names: a letter for the tier and a serial number. Official bays differ.
    sections: Array.from({ length: count }, (_, i) => name + (i + 1)),
    sectionFill: 0.888, // Estimated, fitted to the seat count
    seating: { kind: 'pitch' as const, pitch: 0.5 }, // Estimated
    rowDepth: 0.8, // Estimated
    eyeHeight: 1.2, // Estimated
    underside: name === 'A' ? ('ground' as const) : ('slab' as const),
  }
}

export const mcg: StadiumSpec = {
  id: 'mcg',
  name: 'Melbourne Cricket Ground',
  country: 'Australia',
  note: 'A simplified model built from public figures and estimates that gives both stands the same four tiers. The real view from a seat may differ.',
  research: 'docs/venues/mcg.md',
  sport: 'cricket',
  field,
  goalLabels: { plusX: 'North wicket', minusX: 'South wicket' },
  northTurn: 0.25, // Confirmed that the bowling ends are north and south
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: 1350, // Calculated, 950 on the towers and 400 under the roof
    lights: [ // 75 m tower height confirmed. Six towers simplified to four; positions estimated
      { position: [95, 75, 115], weight: 1 },
      { position: [95, 75, -115], weight: 1 },
      { position: [-95, 75, 115], weight: 1 },
      { position: [-95, 75, -115], weight: 1 },
    ],
    note: 'The 75 m tower height is public. The six towers are simplified to four, and their positions and brightness are estimates.',
  },
  tiers: [
    { ...tier('A', 40, 0), rows: 24, baseHeight: 1, rise: 0.3 },
    { ...tier('B', 40, 16), rows: 14, baseHeight: 11.5, rise: 0.4 },
    { ...tier('C', 40, 25), rows: 14, baseHeight: 20, rise: 0.46 },
    { ...tier('D', 48, 36.6), rows: 25, baseHeight: 27, rise: 0.5 },
  ],
  defaultFov: 60,
  obstacles: [], // The size of the two scoreboards is public, but not their exact position
}
