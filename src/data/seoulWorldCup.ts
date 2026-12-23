import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // Confirmed
const halfX = field.length / 2 + 17 // Calculated; the 17 m goal-line setback is confirmed
const halfZ = field.width / 2 + 11 // Calculated; the 11 m touchline setback is confirmed
const chamfer = 20 // Estimated, 45° chamfer length of the first lower row

// Runs from +Z (east) toward +X (north). Our own names, because the level and order of the official sections are unclear.
// Estimated: the 68 sections (calculated) are split 34 per level and shared out by side length.
const sides = [
  ['E', 8], ['NE', 2], ['N', 5], ['NW', 2],
  ['W', 8], ['SW', 2], ['S', 5], ['SE', 2],
] as const

function stands(
  level: number,
  offset: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise' | 'sectionFill'>,
): TierSpec[] {
  const plan = {
    kind: 'chamferedRect' as const,
    halfX: halfX + offset,
    halfZ: halfZ + offset,
    chamfer: chamfer + (2 - Math.SQRT2) * offset, // Calculated, octagon offset outward
  }
  const breaks = planBreaks(plan)
  const bounds = [breaks[7] - 1, ...breaks] // The east side starts just before turn 0.

  return sides.map(([side, count], i) => ({
    id: level + side,
    plan,
    arc: { from: bounds[i], to: bounds[i + 1] },
    sections: Array.from({ length: count }, (_, j) => level + side + (j + 1)),
    ...profile,
    seating: { kind: 'pitch', pitch: 0.48 }, // Estimated
    rowDepth: 0.8, // Estimated
    eyeHeight: 1.2, // Estimated
    underside: 'ground', // Estimated; a 1 m gap separates the upper front edge from the lower back edge.
  }))
}

export const seoulWorldCup: StadiumSpec = {
  id: 'seoul-world-cup',
  name: 'Seoul World Cup Stadium',
  country: 'South Korea',
  note: 'A simplified model built from public figures and estimates. The real view from a seat may differ.',
  research: 'docs/venues/seoul-world-cup.md',
  sport: 'football',
  field,
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 2590, // Confirmed average illuminance; the measuring plane is estimated to be horizontal
    fixtureCount: 336, // Estimated: 268 lights plus 68 added locations, counted as 68 lights
    lights: [ // Estimated, inner edge of the roof
      { position: [37.75, 46, 51], weight: 1 },
      { position: [37.75, 46, -51], weight: 1 },
      { position: [-37.75, 46, 51], weight: 1 },
      { position: [-37.75, 46, -51], weight: 1 },
    ],
    note: 'The 2,590 lux average is a public figure, but its measuring plane is not stated and the light positions are estimates.',
  },
  // Confirmed: 30,566 lower and 34,000 upper seats, leaving out 2,138 others from the total of 66,704.
  tiers: [
    ...stands(1, 0, { // Measured from the first lower row's eye position
      rows: 33, // Estimated
      baseHeight: 1.5, // Estimated
      rise: 0.3625, // Estimated, about 24.4°
      sectionFill: 0.8964, // Estimated
    }),
    ...stands(2, 27.4, { // Estimated, horizontal distance to the first upper row's eye position
      rows: 27, // Estimated
      baseHeight: 20.2, // Estimated
      rise: 0.51, // Estimated, about 32.5°
      sectionFill: 0.9135, // Estimated
    }),
  ],
  defaultFov: 60, // Same display setting as the fictional stadium
  obstacles: [], // Positions or sizes of rails, masts and scoreboards are unconfirmed.
}
