# Santiago Bernabéu, Madrid

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Real Madrid, rebuilt with a retractable roof. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 83,186 | Confirmed | 1 |  |
| Pitch | 105 × 68 | Estimated |  | The standard size. The map shows 104.5 × 70.6 (2) |
| Outline of the building | 242.4 × 219.2 | Calculated | 3 | Its long side runs across the pitch |
| Direction of the pitch | 4° east of north | Calculated | 2 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. All five levels run all the way around.

| Parameter | Lower | First | Second | Third | Fourth | Status |
|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 7 | 27 | 38 | 46.5 | 56.7 | Estimated |
| Rows | 28 | 14 | 14 | 13 | 12 | Estimated |
| Angle | 22 | 31 | 35 | 37 | 39 | Estimated |
| First to last floor height | 1 to 9.9 | 13 to 19.2 | 20.5 to 27.6 | 30.3 to 37.5 | 39 to 46 | Estimated |
| Sections | 44 | 48 | 48 | 48 | 48 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 24 to 83 | 47 to 64 | 77 to 96 | 52 to 62 | 67 to 76 | Calculated |
| Seats | 22,992 | 13,576 | 15,456 | 15,540 | 15,544 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 83,108 seats, 0.1% fewer than 83,186. The rows were fitted to this total, so the match does not support them.
- The front starts 7.5 from the goal line, and its corner radius is 8. Both are estimated from photos.
- **Check against the outline**: the seats span 237.8 × 199.8, inside the 242.4 × 219.2 on the map. The building is wider across the pitch, but the model is wider along it, so the two do not have the same proportions.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±38, 54, ±30] | Estimated | Above the last row, under the roof |

## 4. Not in the model

- The roof, the boxes and the ring of video screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with an [interior photo](https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernabeu_(53988637843).jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Straight stands close to the pitch with tight corners | Yes |
| Several stacked, steep levels all around | Yes, the exact number and extent of the levels are uncertain |
| Roof, ring of screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Santiago Bernabéu Stadium | Wikipedia | https://en.wikipedia.org/wiki/Santiago_Bernab%C3%A9u_Stadium |
| 2 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/1446479375 |
| 3 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/relation/21041481 |
