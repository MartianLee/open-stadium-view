import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 101, width: 68 } // Confirmed
const setback = 5 // Estimated from photos. The building outlines on the map leave 3.4, but they include the roofs.
const rowDepth = 0.76 // Estimated so that the rows fit the depth of the stands on the map
const corner = 5 // Estimated corner radius of the front edge

const sides = { Dalglish: 0, Road: 1, Main: 2, Kop: 3 } // From +Z (southeast) toward +X (northeast)

/**
 * One level of one of the four separate stands. It covers its straight side and part of the corner
 * at both ends: 0 stops where the corner starts, and 1 meets the next stand on the diagonal.
 */
function stand(
  side: keyof typeof sides,
  name: string,
  start: number,
  reach: number,
  sections: number,
  angle: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'underside'>,
): TierSpec {
  const d = start + rowDepth / 2 // The eye is in the middle of the row.
  const plan = {
    kind: 'roundedRect' as const,
    halfX: field.length / 2 + setback + d,
    halfZ: field.width / 2 + setback + d,
    cornerRadius: corner + d,
  }
  const [first, second] = planBreaks(plan)
  const extra = ((second - first) / 2) * reach
  const half = (sides[side] % 2 === 0 ? first : 0.25 - second) + extra
  const middle = sides[side] / 4
  return {
    id: name,
    plan,
    arc: { from: middle - half, to: middle + half },
    // Our own names from the stand and a serial number, not the official block numbers.
    sections: Array.from({ length: sections }, (_, i) => name + (i + 1)),
    sectionFill: 0.9, // Estimated
    seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
    rowDepth,
    rise: rowDepth * Math.tan((angle * Math.PI) / 180), // Estimated
    eyeHeight: 1.2, // Estimated
    ...profile,
  }
}

export const anfield: StadiumSpec = {
  id: 'anfield',
  name: 'Anfield',
  country: 'United Kingdom',
  note: 'A simplified model. The pitch size and the total number of seats are public; the seats in each stand are partly approximate, and rows and angles are estimates checked against a map and photos. The roofs are left out. The real view from a seat may differ.',
  research: 'docs/venues/anfield.md',
  sport: 'football',
  field,
  goalLabels: { plusX: 'North goal', minusX: 'Kop goal' },
  northTurn: 0.36, // Calculated: the pitch points 40° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, along the front edge of the two side roofs
      { position: [28, 28, 40], weight: 1 },
      { position: [28, 34, -40], weight: 1 },
      { position: [-28, 28, 40], weight: 1 },
      { position: [-28, 34, -40], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness, a UEFA minimum of 1,400 lux, and the light positions are estimates.',
  },
  // Rows are estimated from the seats and the depth of each stand.
  tiers: [
    stand('Dalglish', 'DalglishLower', 0, 0.4, 9, 26, { rows: 35, baseHeight: 1, underside: 'ground' }),
    stand('Dalglish', 'DalglishUpper', 17, 0.35, 9, 35, { rows: 23, baseHeight: 13.7, underside: 'slab' }),
    stand('Road', 'RoadLower', 0, 1, 8, 24, { rows: 40, baseHeight: 1, underside: 'ground' }),
    stand('Road', 'RoadUpper', 28, 0.9, 10, 34, { rows: 37, baseHeight: 17.5, underside: 'slab' }),
    stand('Main', 'MainLower', 0, 1, 11, 24, { rows: 40, baseHeight: 1, underside: 'ground' }),
    stand('Main', 'MainMiddle', 29, 0.5, 10, 30, { rows: 14, baseHeight: 16.6, underside: 'slab' }),
    stand('Main', 'MainUpper', 38, 0.4, 11, 34, { rows: 34, baseHeight: 24.4, underside: 'slab' }),
    stand('Kop', 'Kop', 0, 0.8, 9, 26, { rows: 69, baseHeight: 1, underside: 'ground' }),
  ],
  defaultFov: 60, // Shared display setting
  obstacles: [], // The size and position of the screens were not found.
}
