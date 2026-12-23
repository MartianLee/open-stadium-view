import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // Confirmed
const setback = 7.97 // Confirmed for the east, north and west sides
const southSetback = 4.985 // Confirmed
const rowDepth = 0.8 // Estimated
const southRowDepth = 0.75 // Estimated, so that the south stand holds its 17,500 seats without its cut-off ends
const corner = 8 // Estimated corner radius of the front edge

// Share of a corner left without seats where levels at different heights meet. Estimated; without it
// the end of one stand would hide the pitch from the other.
const GAP = 0.11

type Side = 'E' | 'NE' | 'N' | 'NW' | 'W' | 'SW' | 'S' | 'SE'
// From +Z (east) toward +X (north)
const order: Side[] = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE']
const slope = (angle: number, depth = rowDepth) => depth * Math.tan((angle * Math.PI) / 180)

function stands(
  level: number,
  start: number,
  sides: Array<[side: Side, sections: number, rows: number]>,
  profile: Pick<TierSpec, 'baseHeight' | 'rise' | 'sectionFill'>,
  {
    goalSetback = setback,
    gaps = {},
    rowDepth: depth = rowDepth,
    trims = {},
  }: {
    goalSetback?: number
    gaps?: Partial<Record<Side, 'start' | 'end'>>
    rowDepth?: number
    trims?: Partial<Record<Side, TierSpec['trim']>>
  } = {},
): TierSpec[] {
  const d = start + depth / 2 // The eye is in the middle of the row.
  const plan = {
    kind: 'roundedRect' as const,
    halfX: field.length / 2 + goalSetback + d, // Calculated
    halfZ: field.width / 2 + setback + d, // Calculated
    // The south stand is closer to the goal line. A smaller corner lets it start where the side stands end.
    cornerRadius: corner - (setback - goalSetback) + d,
  }
  const breaks = planBreaks(plan)
  const bounds = [breaks[7] - 1, ...breaks]
  return sides.map(([side, count, rows]) => {
    const i = order.indexOf(side)
    const gap = gaps[side] ? (bounds[i + 1] - bounds[i]) * GAP : 0
    return {
      id: level + side,
      plan,
      arc: {
        from: bounds[i] + (gaps[side] === 'start' ? gap : 0),
        to: bounds[i + 1] - (gaps[side] === 'end' ? gap : 0),
      },
      // Our own names from level, direction and serial number, not the official block numbers.
      sections: Array.from({ length: count }, (_, j) => level + side + (j + 1)),
      ...profile,
      seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
      rows,
      rowDepth: depth,
      eyeHeight: 1.2, // Estimated
      underside: level === 1 ? 'ground' : 'slab',
      trim: trims[side],
    }
  })
}

export const tottenhamHotspur: StadiumSpec = {
  id: 'tottenham-hotspur',
  name: 'Tottenham Hotspur Stadium',
  country: 'United Kingdom',
  note: 'A simplified model. The distances to the pitch, the heights of the four stands and the 34° angle of the South Stand are public; the rest is estimated and checked against photos. The roof and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/tottenham-hotspur.md',
  sport: 'football',
  field,
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25, // Calculated from a map, rounded
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum for the top stadium category
    fixtureCount: 324, // Confirmed
    lights: [ // Estimated, along the inner edge of the roof
      { position: [30, 38, 42], weight: 1 },
      { position: [30, 38, -42], weight: 1 },
      { position: [-30, 38, 42], weight: 1 },
      { position: [-30, 38, -42], weight: 1 },
    ],
    note: 'The 324 floodlights under the roof are a public figure. Their positions and the brightness, a UEFA minimum of 1,400 lux, are estimates.',
  },
  // Rows are estimated so that the stands reach their confirmed heights and the seats add up to 62,850.
  tiers: [
    ...stands(1, 0, [['E', 9, 30], ['NE', 2, 30], ['N', 6, 30], ['NW', 2, 30], ['W', 9, 30]], {
      baseHeight: 1,
      rise: slope(22),
      sectionFill: 0.86,
    }),
    // One level that wraps around the south end. The angle is confirmed. Photos show that its ends slope back
    // above the walkway, which is level with the second level beside it. How far they do is estimated.
    ...stands(1, 0, [['SW', 3, 65], ['S', 7, 65], ['SE', 3, 65]], {
      baseHeight: 1,
      rise: slope(34, southRowDepth),
      sectionFill: 0.92,
    }, {
      goalSetback: southSetback,
      gaps: { SW: 'start', SE: 'end' },
      rowDepth: southRowDepth,
      trims: { SW: { end: 'from', row: 22, share: 0.65 }, SE: { end: 'to', row: 22, share: 0.65 } },
    }),
    // Two shallow premium levels on the long sides, and one deeper level in the north.
    ...stands(2, 18, [['E', 9, 10], ['W', 9, 10]], { baseHeight: 11.5, rise: slope(29), sectionFill: 0.86 }),
    ...stands(2, 18, [['NE', 3, 14], ['N', 6, 14], ['NW', 3, 14]], {
      baseHeight: 12.5,
      rise: slope(31),
      sectionFill: 0.86,
    }, { gaps: { NE: 'start', NW: 'end' } }),
    // A tenth row would lie so far under the upper level that a third of the pitch is hidden.
    ...stands(3, 22, [['E', 9, 9], ['W', 9, 9]], { baseHeight: 16.6, rise: slope(33), sectionFill: 0.86 }),
    ...stands(4, 26, [['E', 9, 23], ['NE', 4, 25], ['N', 6, 25], ['NW', 4, 25], ['W', 9, 22]], {
      baseHeight: 21.9,
      rise: slope(35),
      sectionFill: 0.86,
    }),
  ],
  defaultFov: 60, // Shared display setting
  obstacles: [], // The size and position of the four screens were not found.
}
