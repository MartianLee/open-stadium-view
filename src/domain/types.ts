// Lengths are in meters. fov is in degrees, yaw in radians, and arc and northTurn in turns. The origin is the center of the field.
// X runs between the two end targets, Y is up, and Z points toward the sideline stands at a right angle to X.

export type Vec3 = [number, number, number]

export interface Seat {
  id: string
  stadiumId: string
  section: string
  row: number
  seat: number
  position: Vec3 // Eye position of a seated spectator
  yaw: number // Y rotation of the direction behind the seat (radians)
  lookAt: Vec3
  fov: number // Vertical field of view
}

export interface Obstacle {
  id: string
  kind: 'rail' | 'pillar' | 'scoreboard'
  center: Vec3
  size: Vec3 // Full width, height and depth of an axis-aligned box
}

/** Plan curve through the first row's eye positions. */
export type PlanSpec =
  | { kind: 'ellipse'; radiusX: number; radiusZ: number }
  | { kind: 'roundedRect'; halfX: number; halfZ: number; cornerRadius: number }
  | { kind: 'chamferedRect'; halfX: number; halfZ: number; chamfer: number } // Octagon with 45° corners

/** Either every row has the same number of seats, or rows gain seats with length at a fixed pitch. */
export type SeatingSpec =
  | { kind: 'fixed'; seatsPerRow: number }
  | { kind: 'pitch'; pitch: number }

/** A block of stands sharing one profile: a level, or the stand on one side. */
export interface TierSpec {
  id: string
  plan: PlanSpec
  // Span in turns. 0 is the middle of the +Z side, 0.25 of +X, 0.5 of -Z and 0.75 of -X.
  arc: { from: number; to: number }
  sections: string[] // Section names in order from from to to. Unique within a venue.
  sectionFill: number // Share of the section width taken by seats. The rest is aisle.
  seating: SeatingSpec // Sets the number of seats in one row of one section.
  rows: number
  rowDepth: number
  baseHeight: number // Floor height of the first row
  rise: number
  eyeHeight: number
  underside: 'ground' | 'slab' // Filled down to the ground, or open above the level below and filled only behind it.
  // One end of the block slopes back: rows behind `row` get shorter, until the last row has lost `share` of the
  // outer section's width. Only for ground levels with seats at a fixed pitch.
  trim?: { end: 'from' | 'to'; row: number; share: number }
}

/** Indoor venues light the court and seating separately from the ceiling. Time and weather have no effect. */
export interface IndoorLighting {
  seatingLux: number // Average horizontal illuminance of the seating zone
  grid: { length: number; width: number; height: number } // X and Z extent and height of the ceiling grid that holds the lights
}

/** Match lighting. Groups many fixtures into 1 to 4 representative lights. */
export interface MatchLighting {
  indoor: IndoorLighting | null // null for outdoor venues
  horizontalLux: number // Average horizontal illuminance on the field
  fixtureCount: number | null // Number of fixtures. May be an estimate; null if unknown
  lights: Array<{ position: Vec3; weight: number }> // weight is relative output
  note: string // Sentence shown in the app about where the lighting values come from
}

/** Screens on the four sides of a scoreboard box. For display only, never used in the view check. */
export interface ScreenSpec {
  obstacleId: string
  side: { width: number; height: number } // The two faces toward ±Z
  end: { width: number; height: number } // The two faces toward ±X
}

/** Baseball. The line from home plate to center field runs along +X. */
export interface Diamond {
  homeX: number // X of home plate
  foulWidth: number // Foul ground outside each foul line, up to the stands
  backstop?: number // Distance from home plate to a straight backstop. Without it the circle of the field ends the foul ground.
  fenceHeight: number // Outfield fence. Drawn, but not part of the view check.
  leftWall?: { height: number; length: number } // Higher part of the fence, from the left foul pole along the fence
}

export interface StadiumSpec {
  id: string
  name: string
  country: string | null // English country name. null for fictional venues
  note: string // Sentence shown in the app about the basis and limits of the model
  research: string | null // Repository path of the research document behind the values. null for fictional venues
  sport:
    | 'football'
    | 'basketball'
    | 'tennis'
    | 'americanFootball'
    | 'cricket'
    | 'baseball'
    | 'handball'
    | 'rugby'
    | 'iceHockey'
    | 'sumo'
  field: { length: number; width: number } // Cricket, baseball and sumo fields are ovals with these diameters.
  diamond?: Diamond // Baseball only
  courtSurface?: 'grass' | 'clay' // Tennis only. A hard court otherwise.
  goalLabels: { plusX: string; minusX: string } // Names of the two end targets that match real directions
  northTurn: number // turn of north. Sets the direction of the sun.
  southern?: boolean // In the southern hemisphere the daytime sun is in the north.
  lighting: MatchLighting
  tiers: TierSpec[]
  defaultFov: number
  screens?: ScreenSpec
  obstacles: Obstacle[]
}

export type StadiumEntry = Pick<StadiumSpec, 'id' | 'name' | 'country'>

export interface StadiumSource {
  list(): StadiumEntry[]
  load(id: string): Promise<{ spec: StadiumSpec; seats: Seat[] }>
}

export interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string; caption: string }>>
}
