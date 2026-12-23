import type { StadiumSpec } from '../domain/types'

const HEIGHT = 21.7 // Calculated, middle hoop height read from the published section

// Every level is a full circle. The first-row radii are estimates between the published floor edge and dome.
function ring(name: string, count: number, radius: number) {
  return {
    plan: { kind: 'ellipse' as const, radiusX: radius, radiusZ: radius },
    arc: { from: 0, to: 1 },
    // Our own names: a letter for the level and a serial number. Official block numbers differ.
    sections: Array.from({ length: count }, (_, i) => name + (i + 1)),
    seating: { kind: 'pitch' as const, pitch: 0.5 }, // Estimated
    eyeHeight: 1.2, // Estimated
  }
}

export const kspoDome: StadiumSpec = {
  id: 'kspo-dome',
  name: 'KSPO Dome',
  country: 'South Korea',
  note: 'A simplified model of the Olympic Gymnastics Arena with the handball court of the 1988 Olympics. Seats per floor are public; angles and rows are estimates. Floor seats, retractable seats and the roof are left out. The real view from a seat may differ.',
  research: 'docs/venues/kspo-dome.md',
  sport: 'handball',
  field: { length: 40, width: 20 }, // Confirmed, handball court
  goalLabels: { plusX: 'Goal 1', minusX: 'Goal 2' }, // The direction of the court was not found
  northTurn: 0.5, // Has no effect indoors
  lighting: {
    indoor: {
      seatingLux: 800, // Estimated
      grid: { length: 64, width: 64, height: HEIGHT }, // Calculated, diameter of the middle hoop
    },
    horizontalLux: 1500, // Estimated
    fixtureCount: null,
    lights: [ // Photos show lights along the hoops. Positions estimated
      { position: [12, HEIGHT, 12], weight: 1 },
      { position: [12, HEIGHT, -12], weight: 1 },
      { position: [-12, HEIGHT, 12], weight: 1 },
      { position: [-12, HEIGHT, -12], weight: 1 },
    ],
    note: 'Photos from 1988 show lights on the hoops of the dome. Their height is read from a published section, and the brightness is an estimate.',
  },
  // Block counts are confirmed. Rows, depths, heights and the fill ratios fitted to the seat counts are estimates.
  tiers: [
    {
      id: '2F',
      ...ring('L', 22, 33),
      rows: 16,
      rowDepth: 0.8,
      sectionFill: 0.84,
      baseHeight: 3.5,
      rise: 0.37,
      underside: 'ground',
    },
    {
      id: '3F',
      ...ring('U', 30, 47),
      rows: 13,
      rowDepth: 0.85,
      sectionFill: 0.89,
      baseHeight: 10.5,
      rise: 0.45,
      underside: 'ground',
    },
  ],
  defaultFov: 60,
  obstacles: [],
}
