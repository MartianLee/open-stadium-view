# Venue model design

## Data contract

These TypeScript interfaces are the reference for the implementation. All lengths are in meters. `fov` is in degrees, `yaw` in radians, and `arc` and `northTurn` in turns (1 is a full circle). The origin is the center of the field, X runs between the two end targets (goals, hoops, baselines or wickets), Y is up, and Z points toward the sideline stands at a right angle to X.

```ts
type Vec3 = [number, number, number]

interface Seat {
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

interface Obstacle {
  id: string
  kind: 'rail' | 'pillar' | 'scoreboard'
  center: Vec3
  size: Vec3 // Full width, height and depth of an axis-aligned box
}

/** Plan curve through the first row's eye positions. */
type PlanSpec =
  | { kind: 'ellipse'; radiusX: number; radiusZ: number }
  | { kind: 'roundedRect'; halfX: number; halfZ: number; cornerRadius: number }
  | { kind: 'chamferedRect'; halfX: number; halfZ: number; chamfer: number } // Octagon with 45° corners

/** Either every row has the same number of seats, or rows gain seats with length at a fixed pitch. */
type SeatingSpec =
  | { kind: 'fixed'; seatsPerRow: number }
  | { kind: 'pitch'; pitch: number }

/** A block of stands sharing one profile: a level, or the stand on one side. */
interface TierSpec {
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
interface IndoorLighting {
  seatingLux: number // Average horizontal illuminance of the seating zone
  grid: { length: number; width: number; height: number } // X and Z extent and height of the ceiling grid that holds the lights
}

/** Match lighting. Groups many fixtures into 1 to 4 representative lights. */
interface MatchLighting {
  indoor: IndoorLighting | null // null for outdoor venues
  horizontalLux: number // Average horizontal illuminance on the field
  fixtureCount: number | null // Number of fixtures. May be an estimate; null if unknown
  lights: Array<{ position: Vec3; weight: number }> // weight is relative output
  note: string // Sentence shown in the app about where the lighting values come from
}

/** Screens on the four sides of a scoreboard box. For display only, never used in the view check. */
interface ScreenSpec {
  obstacleId: string
  side: { width: number; height: number } // The two faces toward ±Z
  end: { width: number; height: number } // The two faces toward ±X
}

interface Diamond {
  homeX: number // X of home plate
  foulWidth: number // Foul ground outside each foul line, up to the stands
  backstop?: number // Distance from home plate to a straight backstop
  fenceHeight: number // Outfield fence. Drawn, but not part of the view check.
  leftWall?: { height: number; length: number } // Higher part of the fence, from the left foul pole along the fence
}

interface StadiumSpec {
  id: string
  name: string
  country: string | null // English country name. null for fictional venues
  note: string // Sentence shown in the app about the basis and limits of the model
  research: string | null // Repository path of the research document behind the values. null for fictional venues
  sport:
    | 'football' | 'basketball' | 'tennis' | 'americanFootball' | 'cricket' | 'baseball' | 'handball'
    | 'rugby' | 'iceHockey' | 'sumo'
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

type StadiumEntry = Pick<StadiumSpec, 'id' | 'name' | 'country'>

interface StadiumSource {
  list(): StadiumEntry[]
  load(id: string): Promise<{ spec: StadiumSpec; seats: Seat[] }>
}

interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string; caption: string }>>
}
```

The local source reads a seed and generates the seats. A future API would return the same format. Photos have only an interface and are linked by seat ID.

## Plan curves and levels

- The stands are a list of `TierSpec`. Each level has one, or each stand has one when the sides differ in structure.
- Positions use `turn`, measured in revolutions. 0 is the middle of the +Z side, 0.25 of +X, 0.5 of -Z and 0.75 of -X. An `arc` shorter than one revolution makes a stand with closed ends.
- An ellipse divides the angle evenly. A rounded rectangle and an octagon divide the first-row perimeter evenly by length. Back rows are the first-row curve offset outward in parallel.
- With `fixed` `seating`, every row has the same number of seats. For N sections, section index i (from 0), M seats per row and seat s (from 1), turn = from + (to − from) × (i + 0.5 + sectionFill × (s − (M+1)/2) / M) / N.
- With `pitch` `seating`, a row gets as many seats as fit within its section length × sectionFill at the given pitch. Longer back rows get more seats. Where a row bends by 45° inside a section, each straight piece is filled on its own and 0.11 stays free on both sides of the bend, so seats beside it do not run into each other.
- `ground` `underside` fills the stand down to the ground. `slab` leaves it open above the level below, 0.2 thick at the outer edge of each step, and fills it down to the ground from just behind that level (`groundedFrom` in `src/domain/plan.ts`). The rows under an overhang stay free. If a lower level reaches farther out, the whole level stays a slab. That is the case only for the suites of Chase Center, which hang in front of the wall of the upper level. The outer walls are plain and do not copy a real facade.
- The end target depends on the sport. The table under "Selection and camera" lists them.
- Cricket, baseball and sumo fields are ovals with the diameters in `field`. In baseball, home plate is at `diamond.homeX` on the X axis, the line to center field runs along +X, and the field also ends `diamond.foulWidth` outside each foul line and, where `diamond.backstop` is set, that far behind home plate. Every other field is a rectangle, with rounded corners for an ice rink. A sumo ring is raised by 0.55, so its targets and wrestlers are too. `src/domain/field.ts` decides whether a point is on the field and gives its outline. Players, rain, the baseball surface and the section map all use it.

## Real venue models

These are simplified models built from public figures and estimates. Each venue's sources, and whether each value is confirmed, calculated or estimated, are recorded in `docs/venues/`. Ticket sellers' seating charts and private drawings are not used. Public photos may be used to check or correct the layout; values read from them are estimates, and the photos are not stored. The `note` shown in the app says that the model is an approximation. Every model must pass the shared checks in `tests/describeVenue.ts`.

## Fictional stadium seed and seat coordinates

- The venue ID is `oval`, the pitch is 105 × 68, and the default field of view is 60°.
- The first-row radii are X 80 and Z 54. There are 16 sections from A to P with 8 rows each and 11 seats per row, 1,408 seats in total. Row depth is 0.85, the first floor height is 1, the rise per row is 0.4 and the eye height is 1.2.
- Pillar `P1` is centered at [0, 3, 50] with size [0.6, 6, 0.6]. The top rail bar `R1` is centered at [0, 2.1, 52] with size [16, 0.08, 0.08].
- Section index i starts at 0; row r and seat s start at 1. For N sections and M seats per row, θ = 2π × (i + 0.9 × (s − (M+1)/2) / M) / N. This leaves aisles between sections.
- With d = (r−1) × rowDepth, the position is [(radiusX+d)sinθ, baseHeight+(r−1)rise+eyeHeight, (radiusZ+d)cosθ]. Seat meshes sit below the eye.
- IDs have the form `stadiumId-section-row-seat`. For example, the eye position of `oval-A-1-6` is [0, 2.2, 54]. The default lookAt is [0, 0, 0].

## Screen layout

On screens wider than 768 px, a 320 px panel sits beside the 3D scene. On narrower screens the scene takes the top half and the panel the bottom half. The panel scrolls on its own, so opening details never resizes the scene.

The seat ID alone decides what the panel shows. There is no separate mode.

| | Overview | View from a seat |
|---|---|---|
| Open | Country, venue, "Choose section on map", seat form | "Back to overview", "Copy link", seat name, verdict card, "Previous seat" and "Next seat", look direction, field of view, seats taken by people, "Copy result" |
| Folded | Lighting and weather, model details and sources | Limits and distances inside the card, scoreboard comparison, "Change seat or venue", lighting and weather, model details and sources |

The seat form is the same element in both views, so values that were not submitted survive folding and going back. When the control that was used disappears, the focus moves to the seat name or, in the overview, to "View from seat".

## Selection and camera

In the overview, the camera fits the pitch and all the stands in view. Rotation and zoom are allowed. Pointer coordinates are normalized to the canvas, and the instanceId of the seat InstancedMesh is converted to a seat ID. The end of a drag is not a click. Only what lies between the near and far planes of the camera, and so is drawn, can be picked. Seats behind stands, rails, pillars and goals are not picked, but seats behind the scoreboard can be, because it is see-through in the overview. "View from seat" in the section, row and seat form calls the same selection function. A click that hits no seat shows a short message, but a drag or pinch does not.

"Choose section on map" in the form opens a map of the sections seen from above. `src/domain/sectionMap.ts` builds the outlines from the same plan curves as the seats, and the UI only draws them. Right is +X and down is +Z, matching the overview. Where levels overlap, the upper level is drawn on top. Pressing a section changes the section in the form, and a row or seat the section lacks snaps to the nearest value, which the form then reports. The current seat stays the same until "View from seat" is pressed. The map zooms from 100% to 400% in a scrollable area. Names that would be too small to read are hidden until the map is zoomed in, and the header always names the section under the pointer or focus. The map does not use ticket sellers' seating charts or show availability.

Selecting a seat saves the overview camera position and the control target and turns OrbitControls off. The camera moves to position and applies lookAt. The look direction can switch between the center and the two end targets. The field of view can be set from 35° to 90°, and the projection matrix is updated. Returning to the overview restores its camera and controls.

"Previous seat" and "Next seat" move by seat number within the same section and row and stop at both ends (`src/domain/neighborSeats.ts`). They keep the look direction and field of view, so neighboring seats can be compared. Every other way into a seat, including the back button, starts from the defaults.

| Sport | End target | Position |
|---|---|---|
| Football | Middle of the goal | [±length/2, 1.22, 0] |
| Basketball | Center of the rim | [±(length/2 − 1.6002), 3.048, 0] |
| Tennis | Middle of the baseline | [±length/2, 0, 0] |
| American football | Middle of the crossbar | [±length/2, 3.048, 0] |
| Cricket | Middle of the wicket | [±10.0584, 0.3556, 0] |
| Handball | Middle of the goal | [±length/2, 1, 0] |
| Rugby | Middle of the crossbar | [±50, 2.925, 0] |
| Ice hockey | Middle of the goal | [±(length/2 − 3.3528), 0.6096, 0] |
| Sumo | Edge of the ring. The center is raised too | [±length/2, 0.55, 0] |
| Baseball | Home plate, and center field 100 from it | [homeX, 0, 0], [homeX + 100, 0, 0] |

## Address and sharing

The address holds the view state so the same seat can be opened again. It looks like `?stadium=oval&seat=oval-A-1-6&time=night&weather=rain`.

- `seat` is the seat ID as is. Without `stadium`, the start of the seat ID identifies the venue. `time` is day, evening or night, and `weather` is clear, cloudy, rain or fog. `crowd` is the share of taken seats: 30, 50, 80 or full. Unknown values of these three fall back to the default. Default values are left out.
- Changing the venue or seat adds a history entry. Changing only the time, weather or crowd edits the current entry.
- An unknown seat or venue is reported as not found, not replaced with a similar one.
- Look direction, field of view, scoreboard framing and the random player placement are left out. None of them affects the verdict.
- "Copy link" puts only the address of this view on the clipboard. If the clipboard is unavailable, both copy buttons show the text to copy by hand.
- "Copy result" turns the `SeatReport` into text and puts the verdict, the hidden share of the field, distances, limits, what people hide unless the seats are empty, research document and address on the clipboard. Nothing is sent elsewhere.

`scripts/seat.mjs` builds reports from the same data and `inspectSeat` without a browser. It loads the app's TypeScript through Vite and opens no port.

## Player figures

These display-only figures help judge distance and size from a seat. The height of 1.80, width of 0.50 and depth of 0.30 are assumptions, and the figures do not represent real people or clubs. The number of players depends on the sport, and they are picked at random from a 1 m grid without overlap (0.5 m on the small sumo ring). The placement depends on the `sport`, `field` and `diamond` of the `StadiumSpec` and an integer seed, and is not stored in the data contract. The seed is drawn once when the scene is created, so the placement stays the same when the seat, look direction or field of view changes, and changes when the venue is reopened. Players are not obstacles in the view check and do not hide seats from picking.

## People in the seats

The view from a seat can show people in the other seats: empty (the default), 30%, 50%, 80% or full. They are made-up people of average size, not a prediction. The overview never shows them, and they cannot be picked.

- `src/domain/crowd.ts` decides who sits where from the seat IDs alone. Each row of a section is split into blocks of ten seats, starting at seat 1, and every full block holds exactly 3, 5, 8 or 10 people, and whoever is there at a lower share is also there at every higher one. The viewer's own seat is left empty, so stepping to the next seat moves nobody else.
- The origin of a figure is the eye position of its seat. The top of the head is 0.12 above the eyes, the head is 0.16 wide and 0.20 deep, the shoulders are 0.44 wide and 0.20 below the eyes, and the body reaches from 0.32 in front of the eyes to 0.22 behind them. All are assumptions. The body ends at the floor, `eyeHeight` below the eyes, so people who sit on the floor have only low, folded legs. A venue with several eye heights gets one set of figures for each.
- People within 15 of the viewer are detailed figures with hair, ears and arms. Everyone else is two boxes, 24 triangles in all. Nothing is built until people are first shown.
- `src/scene/crowdSight.ts` tests the line from the eye to each of the three targets against the figures as they are drawn. People far from every line of sight are skipped first by distance and height. The same test on 600 evenly spread points gives the share of the field that people hide, which is shown as an approximate percentage. Points that a stand (`src/scene/standSight.ts`), an obstacle, the outfield fence or the rink boards hide anyway are not counted, and a target behind one of them is reported as behind part of the venue, not as hidden by a person.
- The result is a `CrowdReport`, separate from the `SeatReport`. It has its own text, status message and line in the copied result, and never changes the verdict. The command line does not include it.

## Match time and weather

These settings compare the same seat under different conditions. Time is day, evening or night. Weather is clear, cloudy, rain or fog. The default is a clear day. All brightness values and sun heights are assumptions for visual comparison.

| Time | Sun direction | Sun | Sky | Match light output |
|---|---|---|---|---|
| Day | South, 50° | 2 | 2 | 0% |
| Evening | West, 10° | 0.6 | 0.8 | 50% |
| Night | None | 0 | 0.25 | 100% |

- `northTurn` sets the sun's direction. In venues marked `southern`, the daytime sun is in the north. Cloudy, rain and fog multiply the sun's intensity by 0.35, 0.2 and 0.15.
- Match lighting uses the representative lights in `lighting`. Divide the rectangle around the field into 5 × 5 cells, whatever the shape of the field, sum weight × height ÷ distance³ over the lights at each cell center, and call the average K. A light's intensity is horizontalLux × weight ÷ K × output × (2 ÷ 1500). For match lighting alone, the ratio between venues equals the ratio of their average illuminance over that rectangle, and 1500 lux is intensity 2. Sky light and materials also add to on-screen brightness, so its ratio differs.
- Indoor venues have `lighting.indoor` and light two zones regardless of time and weather. The court zone hangs the representative lights at the ceiling grid and uses the formula above. The seating zone is treated as light spread over the whole ceiling, with no sun and a sky intensity of seatingLux × (2 ÷ 1500). This light also reaches the court. The lamp array on the ceiling stays inside the grid. It is only a display that gives off no light, and it is hidden in the overview so it does not cover the court.
- Match lights are SpotLights that fall off with distance squared. They fully light the four corners of the field and fade beyond them. A sphere marks each light's position. Shadows are not computed, so roofs and stands do not block the sun.
- Cloudy, rain and fog mix 35%, 50% and 65% gray into the background. Rain and fog use background-colored fog with density d of 0.004 and 0.01. The contrast left at depth r along the look direction is exp(−(d × r)²), which at 100 m in the center of the view is about 85% in rain and 37% in fog. At the edges of the view, the same distance has less depth, so it looks slightly clearer. These values do not reproduce real meteorological visibility.
- Fog is on only in the view from a seat. The overview is far away, so fog would make seats impossible to pick.
- Rain falls only over the field. With the system's reduced-motion setting on, the rain stands still. Nothing else moves on its own, so the scene is redrawn only when something changes or rain falls.
- Time and weather do not affect the verdict or seat picking.

## Scoreboard screens

Venues with `screens` show still images of a player figure centered on the four sides of that obstacle's box. The screens are display only and are not included in verdicts or in what hides seats from picking. They appear only in the view from a seat and are hidden in the overview, where the scoreboard is see-through. Four images, for two panel ratios and two framings, are captured once in a separate scene when the scene is created, and again when the WebGL context is restored. Their material ignores lights and fog.

Both framings are assumptions.

| Framing | Part shown on the screen | Share of the screen height |
|---|---|---|
| Full body | 1.8, from the feet to the top of the head | 80%, with 10% margins above and below |
| Close-up | 1.0 of upper body, cut at a height of 0.8 | 90%, with a 10% margin above |

A seat's reference face is the one whose outward normal is closest to the direction from the screen center to the eye. The viewing angle is atan2(|a × b|, a · b) for the vectors a and b from the eye to the bottom of the visible part and the top of the head, so it includes the shrinking seen when looking up at a slant. The comparison is the same part of a 1.8 player standing at center court [0, 0, 0]. The positions of the randomly placed players, the current look direction and the field of view do not affect these values. `src/domain/scoreboard.ts` does the calculation and the UI only shows the result.

## View check

When a seat is selected, a Raycaster is cast from the eye in the normalized direction of each of the three targets. near is 0.001 and far is the target distance minus 0.001. The scene's world matrices are updated first, and only obstacle meshes are checked. The ID of the first obstacle hit is recorded for each target.

`fieldHidden` is the share of 600 evenly spread points on the field that a stand, obstacle, outfield fence or rink board hides from the eye (`src/scene/venueSight.ts`). It is not part of the verdict and has its own sentence. A share under 1% is given as "less than 1%", because points can miss something small. Faces of the stands that no line can reach are left out first: those outside the box around the eye and the points seen from above, those above the eye and those below every line. The people in the seats use the same test, so the two shares never count a point twice.

The result is a single `SeatReport` shared by the app, the status message, the copied text and the command line.

| Verdict | Condition |
|---|---|
| `blocked` Partly obstructed | At least one target is blocked. Shows the blocked targets and the obstacle names. |
| `clear` No obstruction | Obstacles were checked and every target is open. Shows the number of obstacles checked. |
| `no-obstacles` No obstacles to check | The model has no obstacles. This does not mean nothing blocks the view. |

The verdict card always has "Estimate" in its title. Its short reasons, distances and results come from `src/domain/seatReport.ts`, like the status message and the copied text, and the full limits are in its details. The status message and the copied text give the limits with the verdict. The current look direction and field of view do not affect the verdict. It does not guarantee that players, crowds or real structures leave the view clear. What people in the seats hide is reported separately, as described under "People in the seats".
