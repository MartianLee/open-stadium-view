# Indian Wells Tennis Garden, Stadium 1

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The second largest outdoor tennis stadium in the world and the main court of the BNP Paribas Open. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 16,100 | Confirmed | 1 |  |
| Court | 23.77 × 10.97 | Confirmed |  | Rules of Tennis, doubles court |
| Opening around the court | 45.7 × 32.6, with cut corners | Calculated | 2 |  |
| Outline of the stadium | 168 × 186 | Calculated | 2 | With the banks and paths around the bowl |
| Direction of the court | North to south | Calculated | 2 |  |

## 3. Model parameters

+X points to the north baseline and -X to the south baseline. Both levels run all the way around.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 10.8 | 35.8 | Estimated |
| Rows | 27 | 11 | Estimated |
| Angle | 22 | 32 | Estimated |
| First to last floor height | 1.2 to 9.8 | 13.5 to 18.5 | Estimated |
| Sections | 32 | 40 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 56 to 148 | 144 to 171 | Calculated |
| Seats | 9,692 | 6,320 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 16,012 seats, 0.5% fewer than 16,100. The rows were fitted to this total, so the match does not support them.
- The cut corners are 7 long on each side, measured on the map.
- **Check against the outline**: the seats span 112.6 × 99.4, well inside the outline on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±48, 32, ±48] | Estimated | Tall poles on the rim, as in photos |

## 4. Not in the model

- The suites between the two levels, the awnings and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of [Stadium 1](https://commons.wikimedia.org/wiki/File:Indian_Wells_Tennis_Garden,_Stadium_1.jpg) and [the same court in 2023](https://commons.wikimedia.org/wiki/File:Indian_Wells_Tennis_Garden_2023_(cropped).jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Eight-sided bowl | Yes |
| Lower bowl, ring of suites, upper level | Yes, with a bare wall in place of the suites |
| Awnings, screens | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Indian Wells Tennis Garden | Wikipedia | https://en.wikipedia.org/wiki/Indian_Wells_Tennis_Garden |
| 2 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/relation/18810421 |
