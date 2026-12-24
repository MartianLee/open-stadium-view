# Rod Laver Arena, Melbourne

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The main court of the Australian Open since 1988 and the first tennis venue with a retractable roof. The model shows it open. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, tennis | 14,820 | Confirmed | 1 |  |
| Court | 23.77 × 10.97 | Confirmed |  | Rules of Tennis, doubles court |
| Outline of the building | 127.1 × 110.7 | Calculated | 2 |  |
| Height of the building | 30 | Calculated | 2 | A height tag on the map |
| Direction of the court | 8° east of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north baseline and -X to the south baseline. Both levels run all the way around.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 8 | 30 | Estimated |
| Rows | 26 | 12 | Estimated |
| Angle | 23 | 32 | Estimated |
| First to last floor height | 1.8 to 10.3 | 12.5 to 18 | Estimated |
| Sections | 32 | 36 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 16 to 50 | 108 to 136 | Calculated |
| Seats | 8,588 | 6,108 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 14,696 seats, 0.8% fewer than 14,820. The rows were fitted to this total, so the match does not support them.
- The first row is 8.0 from the sideline and 10.1 from the baseline, with a corner radius of 10. All are estimated from photos.
- **Check against the outline**: the seats span 106.4 × 89.4, inside the 127.1 × 110.7 on the map.
- The run-off around the court is green in the model, as for every hard court here. It is blue in reality.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±28, 24, ±20] | Estimated | Around the opening in the roof, as in photos |

## 4. Not in the model

- The roof, the suites and the screens. The size and position of the screens were not found, so the model has no obstacles.
- The players' benches and the seats beside them on the floor.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [2023 quarter-final](https://commons.wikimedia.org/wiki/File:Rod_Laver_Arena_Melbourne_Park_Australian_Open_2023_quarter_final.jpg) and the [whole arena](https://commons.wikimedia.org/wiki/File:Inside_Rod_Laver_Arena.JPG) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Two levels all around with round corners | Yes |
| Wide margin around the court | Yes |
| Roof, suites, screens | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Rod Laver Arena | Wikipedia | https://en.wikipedia.org/wiki/Rod_Laver_Arena |
| 2 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/45738964 |
| 3 | Court | OpenStreetMap contributors | https://www.openstreetmap.org/way/1239949235 |
