import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // Estimated, pitch lines use the K League recommended size
const setback = 7 // Confirmed; the reported distance is estimated to start at the pitch lines on all four sides
const rowDepth = 0.8 // Estimated
const lowerRows = 9 // Estimated from aerial photos
const upperStart = lowerRows * rowDepth + 2 // Calculated; the walkway between levels is estimated at 2 m

type Side = 'E' | 'NE' | 'N' | 'NW' | 'W' | 'SW' | 'S' | 'SE'
// Index of the first boundary of each side, counted along the octagon from the SE end of the E stand.
const order: Side[] = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE']

function stands(
  level: number,
  start: number,
  sides: Array<[Side, number]>,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise'>,
): TierSpec[] {
  const offset = start + rowDepth / 2 // Calculated, from the front edge of level 1 to the first-row eye of this level
  const plan = {
    kind: 'chamferedRect' as const,
    halfX: field.length / 2 + setback + offset, // Calculated
    halfZ: field.width / 2 + setback + offset, // Calculated
    chamfer: 4 + (2 - Math.SQRT2) * offset, // Calculated: the front-edge chamfer estimated from aerial photos plus the growth from the offset.
  }
  const breaks = planBreaks(plan)
  // Keep both ends of the E stand exactly symmetric so rounding never pushes the middle section boundary off turn 0.
  const bounds = [-breaks[0], ...breaks]

  return sides.map(([side, count]) => {
    const i = order.indexOf(side)
    return {
      id: level + side,
      plan,
      arc: { from: bounds[i], to: bounds[i + 1] },
      // The level and order of the official numbers are unconfirmed, so build our own names from level, direction and serial number.
      sections: Array.from({ length: count }, (_, j) => level + side + (j + 1)),
      sectionFill: 0.82, // Estimated, a ratio fitted to the 12,415 opening seats with longer rows at the back
      seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
      ...profile,
      rowDepth,
      eyeHeight: 1.2, // Estimated; the S standing area is simplified to seated height
      underside: 'ground', // Estimated; a walkway separates the two levels, so they do not overlap.
    }
  })
}

// Which stands exist on each level comes from aerial photos. The five N sections are confirmed; other counts are estimated.
const lower: Array<[Side, number]> = [['E', 10], ['N', 5], ['W', 10], ['S', 5]]
const upper: Array<[Side, number]> = [['SE', 1], ['E', 10], ['NE', 1], ['N', 5], ['S', 5]]

export const daeguImBankPark: StadiumSpec = {
  id: 'daegu-im-bank-park',
  name: 'Daegu iM Bank Park',
  country: 'South Korea',
  note: 'A simplified model built from public figures at opening and estimates, with the layout of the stands checked against photos. The main building in the west and the roof are left out. The real view from a seat may differ.',
  research: 'docs/venues/daegu-im-bank-park.md',
  sport: 'football',
  field,
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 1200, // Estimated, the minimum in K League regulations
    fixtureCount: null,
    lights: [ // Estimated, front edge of the roof
      { position: [29.75, 20, 41], weight: 1 },
      { position: [29.75, 20, -41], weight: 1 },
      { position: [-29.75, 20, 41], weight: 1 },
      { position: [-29.75, 20, -41], weight: 1 },
    ],
    note: 'No lighting data is public, so this uses the K League minimum of 1,200 lux and estimated positions.',
  },
  tiers: [
    ...stands(1, 0, lower, { rows: lowerRows, baseHeight: 1.5, rise: 0.4 }), // Estimated, 26.6° angle (calculated)
    ...stands(2, upperStart, upper, { rows: 13, baseHeight: 6.3, rise: 0.52 }), // Estimated, 33.0° angle (calculated)
  ],
  defaultFov: 60, // Shared display setting
  obstacles: [], // Rail dimensions and auxiliary scoreboard coordinates are unconfirmed; the extra away seats behind the top fence are left out.
}
