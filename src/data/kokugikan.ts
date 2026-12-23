import type { StadiumSpec, TierSpec } from '../domain/types'

const GRID_HEIGHT = 22 // Estimated

/** Seating on four sides of the square around the ring. halfWidth is where the first row starts. */
function level(
  id: string,
  sections: number,
  halfWidth: number,
  cornerRadius: number,
  profile: Pick<TierSpec, 'rows' | 'rowDepth' | 'baseHeight' | 'rise' | 'sectionFill' | 'seating' | 'eyeHeight' | 'underside'>,
): TierSpec {
  const half = halfWidth + profile.rowDepth / 2 // The eye is in the middle of the row.
  return {
    id,
    plan: { kind: 'roundedRect', halfX: half, halfZ: half, cornerRadius: cornerRadius + profile.rowDepth / 2 },
    arc: { from: 0, to: 1 },
    // Our own names: an area and a serial number. Official names differ.
    sections: Array.from({ length: sections }, (_, i) => id + (i + 1)),
    ...profile,
  }
}

export const kokugikan: StadiumSpec = {
  id: 'ryogoku-kokugikan',
  name: 'Ryōgoku Kokugikan',
  country: 'Japan',
  note: 'A simplified model. The ring and the total number of seats are public; rows, heights and distances are estimates checked against photos. Downstairs people sit on the floor; the boxes for four are not modeled one by one. The roof hanging over the ring is left out. The real view from a seat may differ.',
  research: 'docs/venues/ryogoku-kokugikan.md',
  sport: 'sumo',
  field: { length: 4.55, width: 4.55 }, // Confirmed, the ring inside the straw bales
  goalLabels: { plusX: 'East edge', minusX: 'West edge' }, // The sides the wrestlers enter from
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 400, // Estimated; photos show the stands much darker than the ring
      grid: { length: 34, width: 34, height: GRID_HEIGHT }, // Estimated
    },
    horizontalLux: 1500, // Estimated
    fixtureCount: 124, // Confirmed, lights over the ring for television
    lights: [ // Estimated
      { position: [8, GRID_HEIGHT, 8], weight: 1 },
      { position: [8, GRID_HEIGHT, -8], weight: 1 },
      { position: [-8, GRID_HEIGHT, 8], weight: 1 },
      { position: [-8, GRID_HEIGHT, -8], weight: 1 },
    ],
    note: 'The hall lists 124 lights over the ring for television. Their height and brightness are estimates.',
  },
  // The two floors are confirmed. Rows, heights and distances are estimates fitted to the seat count.
  tiers: [
    level('Ringside', 8, 6.5, 2, {
      rows: 5, rowDepth: 0.7, baseHeight: 0, rise: 0.06, sectionFill: 0.8,
      seating: { kind: 'pitch', pitch: 0.65 }, eyeHeight: 0.8, underside: 'ground',
    }),
    // A box is about 1.3 m square and seats four. The rows and pitch follow from that; single boxes are not modeled.
    level('Box', 28, 10.5, 5, {
      rows: 32, rowDepth: 0.65, baseHeight: 0.4, rise: 0.15, sectionFill: 0.93,
      seating: { kind: 'pitch', pitch: 0.65 }, eyeHeight: 0.8, underside: 'ground',
    }),
    level('Upper', 32, 28.5, 16, {
      rows: 14, rowDepth: 0.85, baseHeight: 8, rise: 0.45, sectionFill: 0.8,
      seating: { kind: 'pitch', pitch: 0.55 }, eyeHeight: 1.2, underside: 'slab',
    }),
  ],
  defaultFov: 60,
  obstacles: [],
}
