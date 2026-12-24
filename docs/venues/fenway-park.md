# Fenway Park, Boston

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The oldest ballpark in Major League Baseball, opened in 1912, with the 37 ft wall in left field called the Green Monster. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, night games | 37,755 | Confirmed | 1 | 37,305 by day, when part of center field is covered |
| Box seats and grandstand | 13,778 and 11,562 | Confirmed | 1 |  |
| Dell Technologies and State Street levels | 5,440 | Confirmed | 1 | The Pavilion level of the model |
| Bleachers | 6,474 | Confirmed | 1 |  |
| Seats on the wall | 269 | Confirmed | 1 |  |
| Right field deck | 202 | Confirmed | 1 | Not modeled |
| Fence, left and right pole | 94.5 (310 ft) and 92.0 (302 ft) | Confirmed | 1 |  |
| Fence, center | 118.9 (390 ft) | Confirmed | 1 | The deepest corner is 128.0 (420 ft) away |
| Wall in left field | 11.33 high, 69.5 long in fair territory | Confirmed | 1, 2 | 37 ft 2 in and 228 ft |
| Backstop | 18.3 (60 ft) | Confirmed | 2 |  |
| Direction of center field | About 45° east of north | Calculated | 3 | The left-field wall runs from west to east on the map |

## 3. Model parameters

+X points to center field and +Z to right field. The field is a circle through both poles and center field, cut off behind home plate and along the foul lines.

| Parameter | Box | Grandstand | Pavilion | RightCorner | LeftCorner | Bleachers | Monster | Status |
|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 1 | 26 | 34 | 2 | 2 | 2 | 2 | Estimated |
| Rows | 30 | 15 | 10 | 34 | 31 | 40 | 3 | Estimated |
| Angle | 12 | 21 | 32 | 17 | 17 | 21 | 37 | Estimated |
| First to last floor height | 0.6 to 5.5 | 6.2 to 10.4 | 15 to 19.5 | 0.6 to 8.8 | 0.6 to 8.1 | 1.8 to 13.5 | 11.3 to 12.5 | Estimated |
| Sections | 36 | 36 | 30 | 5 | 1 | 8 | 6 | Estimated |
| Seats | 13,634 | 8,634 | 5,382 | 2,735 | 423 | 6,368 | 270 | Calculated |

- No C-value is given, because the near edge of the field is foul ground beside the stands, not a line that matters for the game.
- Row depth of 0.8, seat pitch of 0.47 or 0.66, eye height of 1.2 and a fill ratio of 0.92 are estimated.
- The model has 37,446 seats, 0.8% fewer than 37,755. The rows were fitted to this total, so the match does not support them.
- The model is symmetric, so both poles are 93.3 (306 ft) away, the average of left and right field. The Triangle in deep center field and the bulge of the bullpens are not modeled.
- The foul ground is 15 wide, which the 18.3 behind home plate needs in this shape. The real foul ground is narrower along the lines, so the seats there are farther from the field than they are in reality.
- The fence is 1.5 high, the confirmed height at the bullpens. In center field it is really 5.2 (17 ft).
- The box seats, the grandstand and the two corners have 25,426 seats together in the model.
- The left corner ends before the foul pole. Farther on, the seats on the wall would hide center field from its last rows. The wall hides up to about 31% of the field from the last rows there.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Lights at [±45, 45, ±95] | Estimated | Tall towers in photos |

## 4. Not in the model

- **The pillars that hold the roof.** They really block the view from some grandstand seats, but their positions were not found. The model says "No obstacles to check" there.
- The roof, the seats on the right field roof, the scoreboards and the manual scoreboard in the wall. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos from the [press box](https://commons.wikimedia.org/wiki/File:View_of_Fenway_Park_from_the_press_box_in_July_2022.jpg) and the [wall](https://commons.wikimedia.org/wiki/File:View_of_Fenway_Park_from_the_top_of_the_Green_Monster.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| High wall in left field with seats on top | Yes |
| Shallow lower stand along both lines, bleachers in center and right | Yes |
| Angled corners and short, irregular outfield | Simplified to a circle |
| Roof and pillars | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Facts and Figures | Boston Red Sox | https://www.mlb.com/redsox/ballpark/facts-figures |
| 2 | Fenway Park | Wikipedia | https://en.wikipedia.org/wiki/Fenway_Park |
| 3 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/relation/11188464 |
