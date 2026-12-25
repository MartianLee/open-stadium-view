# Wrigley Field, Chicago

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the Chicago Cubs, with ivy on the outfield wall and a hand-turned scoreboard above the bleachers in center field. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 41,649 | Confirmed | 1 |  |
| Fence, left and right pole | 108.2 (355 ft) and 107.6 (353 ft) | Confirmed | 1, 2 |  |
| Fence, center | 121.9 (400 ft) | Confirmed | 1, 2 |  |
| Fence, gaps | 112.2 (368 ft) | Confirmed | 2 | Not used |
| Wall | 3.51 (11 ft 6 in) at the bleachers | Confirmed | 2 | 4.57 (15 ft) in the corners |
| Backstop | 16.8 (55 ft) | Confirmed | 2 |  |
| Outline of the stands | 226.1 × 224.9 | Calculated | 3 | Measured along the direction of center field |
| Direction of center field | About 41° east of north | Calculated | 3 | From the stands behind home plate |

## 3. Model parameters

+X points to center field and +Z to right field. The field is an oval through both poles and center field, cut off behind home plate and along the foul lines. How round the oval is, is an estimate.

| Parameter | Box | Terrace | Upper | Bleachers | Center | Status |
|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 1 | 20.8 | 22 | 2 | 14.5 | Estimated |
| Rows | 26 | 17 | 16 | 15 | 14 | Estimated |
| Angle | 13 | 22 | 32 | 28 | 31 | Estimated |
| First to last floor height | 0.6 to 5.1 | 6 to 10.8 | 14.5 to 21.7 | 3.6 to 9.2 | 10 to 15.9 | Estimated |
| Sections | 36 | 36 | 36 | 21 | 6 | Estimated |
| Seats | 13,140 | 10,406 | 9,882 | 6,740 | 2,018 | Calculated |

- No C-value is given, because the near edge of the field is foul ground beside the stands, not a line that matters for the game.
- Row depth of 0.76, seat pitch of 0.46, eye height of 1.2 and a fill ratio of 0.92 are estimated.
- The model has 42,186 seats, 1.3% more than 41,649. The rows were fitted to this total, so the match does not support them.
- The model is symmetric, so both poles are 107.9 (354 ft) away, the average of left and right field. The curved walls in the corners, called the wells, are not modeled.
- The foul ground is 15 wide, which the shape behind home plate needs. The real foul ground is narrower along the lines, so the seats there are farther from the field than they are in reality.
- The gaps between the bleachers and the lower deck beside the foul poles are wider than in reality.
- **Check against the outline**: the seats span 197.2 × 224.7, inside the 226.1 × 224.9 on the map.
- The bleachers hide the near part of the outfield behind the wall, and the corners of the lower deck hide more. The ends of the first and last row of every section lose up to about 15% of the field.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±45, 42, ±95] | Estimated | On the roof, as in photos |

## 4. Not in the model

- **The pillars that hold the upper deck and the roof.** They really block the view from some seats, but their positions were not found. The model says "No obstacles to check" there.
- The roof, the scoreboard, the video boards and the seats on the rooftops across the street. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [bleachers](https://commons.wikimedia.org/wiki/File:Bleacher_Bums.jpg) and [stands along the line](https://commons.wikimedia.org/wiki/File:ChicagoRedStars_at_Wrigley_2.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Lower deck and upper deck around the infield | Yes |
| Bleachers around the outfield, higher in center | Yes |
| Irregular corners of the outfield | Simplified to an oval |
| Roof, pillars, scoreboard | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Wrigley Field guide | MLB | https://www.mlb.com/news/wrigley-field-guide-capacity-seating-chart-parking-and-more |
| 2 | Wrigley Field | Wikipedia | https://en.wikipedia.org/wiki/Wrigley_Field |
| 3 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/17238872 |
