import { planBreaks } from '../domain/plan'
import type { Obstacle, StadiumSpec, TierSpec } from '../domain/types'

const rowDepth = 0.8 // Estimated
const sides = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'] // From +Z toward +X (north)

function stands(
  level: number,
  angle: number,
  d0: number,
  corners: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'sectionFill'>,
): TierSpec[] {
  // The shared model puts the eye mid-row, so add 0.4 m instead of the documented 0.5 m estimate to keep the front setback.
  const d = d0 + rowDepth / 2
  const plan = {
    kind: 'roundedRect' as const,
    halfX: 60 + d, // Calculated from the 120 m inner length
    halfZ: 41.5 + d, // Calculated from the 83 m inner width
    cornerRadius: 7.5 + d, // Estimated, same setback at the corners
  }
  const breaks = planBreaks(plan)
  const bounds = [breaks[7] - 1, ...breaks]
  const counts = [7, corners, 5, corners] // Estimated, corners sit between the long and short sides

  return sides.map((side, i) => ({
    id: level + side,
    plan,
    arc: { from: bounds[i], to: bounds[i + 1] },
    // Only some official block positions are confirmed, so use our own level and direction names.
    sections: Array.from({ length: counts[i % 4] }, (_, j) => level + side + (j + 1)),
    ...profile,
    seating: { kind: 'pitch', pitch: 0.5 }, // Estimated
    rowDepth,
    rise: rowDepth * Math.tan(angle * Math.PI / 180), // Calculated from the confirmed angle and the estimated row depth
    eyeHeight: 1.2, // Estimated
    underside: level === 1 ? 'ground' : 'slab',
  }))
}

function scoreboard(id: string, x: number): Obstacle {
  // The box is axis-aligned, so the confirmed 10° forward tilt is left out.
  return {
    id,
    kind: 'scoreboard',
    center: [x, 42.5, 0], // Estimated, taking the confirmed 42.5 m height as the center
    size: [0.5, 9.2, 21.6], // Thickness estimated, height and width confirmed
  }
}

export const allianzArena: StadiumSpec = {
  id: 'allianz-arena',
  name: 'Allianz Arena',
  country: 'Germany',
  note: 'A simplified model built from public figures and estimates. The real view from a seat may differ.',
  research: 'docs/venues/allianz-arena.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 2500, // Estimated, uses the confirmed main-camera illuminance instead
    fixtureCount: 296,
    lights: [ // Height confirmed, plan positions estimated
      { position: [32.5, 45, 46.5], weight: 1 },
      { position: [32.5, 45, -46.5], weight: 1 },
      { position: [-32.5, 45, 46.5], weight: 1 },
      { position: [-32.5, 45, -46.5], weight: 1 },
    ],
    note: 'The 296 floodlights and their 45 m height are public figures; plan positions and horizontal illuminance are estimates.',
  },
  // Confirmed, all-seated capacity of 70,000. The 75,024 for league matches includes standing places.
  tiers: [
    ...stands(1, 24, 0, 2, { // 24° angle confirmed, start distance and corner section count estimated
      rows: 26, // Estimated
      baseHeight: 1, // Estimated
      sectionFill: 0.895, // Estimated
    }),
    ...stands(2, 30, 18, 5, { // 30° angle confirmed, start distance and corner section count estimated
      rows: 25, // Estimated
      baseHeight: 11.8, // Estimated
      sectionFill: 0.865, // Estimated
    }),
    ...stands(3, 34, 37, 6, { // 34° angle confirmed, start distance and corner section count estimated
      rows: 22, // Estimated
      baseHeight: 25.5, // Estimated
      sectionFill: 0.85, // Estimated
    }),
  ],
  defaultFov: 60, // Same display setting as the shared example
  obstacles: [scoreboard('north', 64), scoreboard('south', -64)], // X positions estimated
}
