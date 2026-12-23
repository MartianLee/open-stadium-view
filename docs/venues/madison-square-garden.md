# Madison Square Garden, New York

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the New York Knicks, opened in 1968 and rebuilt from 2011 to 2013. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, basketball | 19,812 | Confirmed | 2 | The article about the arena gives 20,012 (1) |
| Court | 28.65 × 15.24 | Confirmed | 2 | 94 × 50 ft, the NBA standard |
| Main screens | Four, each 8.53 × 4.79 | Confirmed | 3 | 28 × 15.7 ft |
| Outline of the building | 144.4 × 128.1 | Calculated | 4 |  |

## 3. Model parameters

+X points to one basket and -X to the other. The directions are named Goal 1 and Goal 2.

| Parameter | Floor | Lower | Upper | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 2.6 | 6.9 | 27.9 | Estimated |
| Rows | 4 | 23 | 17 | Estimated |
| Angle | 9 | 24 | 38 | Estimated |
| First to last floor height | 0 to 0.4 | 1 to 8.9 | 13.5 to 23.4 | Estimated |
| Sections | 8 | 28 | 32 | Estimated |
| C-value to the edge of the field, +Z side (mm) | -159 to -109 | 35 to 107 | 141 to 199 | Calculated |
| Seats | 652 | 8,864 | 10,108 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8 or 0.9, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.7 or 0.9 are estimated.
- The model has 19,624 seats, 0.9% fewer than 19,812. The rows were fitted to this total, so the match does not support them.
- The floor seats have their own rectangle around the court. The lower bowl starts behind the area of the ice rink used in the same hall. Both are estimates.
- **Check against the outline**: the seats span 130.4 × 97.4, inside the 144.4 × 128.1 on the map. The real building is round, and its seating is rounder than the model.
- The scoreboard is a box as wide as one screen on every side. Its bottom is 12 above the court, which is an estimate. The auxiliary boards below the main screens, 6 × 29 ft, are left out.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 2,150 lux on the court | Estimated | The same as Chase Center |
| 500 lux in the stands | Estimated | Darker than the court, as in photos |
| Four lights at [±14, 28, ±14] | Estimated | No height of the ceiling was found |

## 4. Not in the model

- The suites, the two bridges hanging from the ceiling and the seats on them.

## 5. Photo comparison

Compared by eye on 2026-12-23 with an [interior photo](https://commons.wikimedia.org/wiki/File:Madison_Square_Garden_court.jpg) on Wikimedia Commons, which shows the arena before the rebuild. No photo of the whole bowl after it was viewed. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Continuous lower bowl and floor seats | Yes |
| Steep upper bowl | From the description of the rebuild, not from a photo |
| Bridges, suites | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Madison Square Garden | Wikipedia | https://en.wikipedia.org/wiki/Madison_Square_Garden |
| 2 | List of NBA arenas | Wikipedia | https://en.wikipedia.org/wiki/List_of_NBA_arenas |
| 3 | Overhauling an Icon: Inside Madison Square Garden's Three-Year Transformation | Sports Video Group | https://www.sportsvideo.org/2013/12/05/overhauling-an-icon-inside-madison-square-gardens-three-year-transformation/ |
| 4 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/138141251 |
