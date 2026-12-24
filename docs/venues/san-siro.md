# San Siro (Stadio Giuseppe Meazza), Milan

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of AC Milan and Inter, opened in 1926 and enlarged with a second ring in the 1950s and a third for the 1990 World Cup. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 75,817 | Confirmed | 1, 2 |  |
| Seats per ring | 26,223, 32,401 and 17,193 | Confirmed | 2 |  |
| Pitch | 105 × 68 | Confirmed | 1 | 106.1 × 66.3 on the map (3) |
| Third ring | Over both ends and one long side | Confirmed | 2 | From the positions of its eleven towers |
| Outline of the building | 260.3 × 183.6 | Calculated | 4 | Reaches 19.6 farther out on the west side |
| Direction of the pitch | 21° east of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. The third ring leaves out the east side, +Z.

| Parameter | First | Second | Third | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 9 | 27.5 | 45 | Estimated |
| Rows | 31 | 31 | 19 | Estimated |
| Angle | 23 | 31 | 39 | Estimated |
| First to last floor height | 1.5 to 10.5 | 14 to 26.6 | 31 to 41.1 | Estimated |
| Sections | 44 | 44 | 32 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 30 to 91 | 22 to 37 | 49 to 62 | Calculated |
| Seats | 25,828 | 32,732 | 16,968 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.7, seat pitch of 0.47, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 75,528 seats, 0.4% fewer than 75,817. The rows were fitted to this total, so the match does not support them.
- That the third ring is on the west side is read from the outline on the map, which reaches farther out there.
- The front starts 9 from the goal line, and its corner radius is 22. Both are estimated from photos.
- **Check against the outline**: the seats span 220.9 × 174.8, inside the 260.3 × 183.6 on the map.
- The three rings have 25,828, 32,732 and 16,968 seats in the model, each within 2% of the published number.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±45, 50, ±38] | Estimated | Under the roof |

## 4. Not in the model

- The roof, the eleven towers and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with an [aerial photo](https://commons.wikimedia.org/wiki/File:San_siro_stadium.jpg) and a [photo of a match in 2009](https://commons.wikimedia.org/wiki/File:2009-08_Derby-_AC_Milan_vs_Inter_at_San_Siro.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three stacked rings | Yes |
| One long side without the third ring | Yes |
| Roof, towers | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | San Siro | Wikipedia | https://en.wikipedia.org/wiki/San_Siro |
| 2 | Stadio Giuseppe Meazza | Wikipedia (Italian) | https://it.wikipedia.org/wiki/Stadio_Giuseppe_Meazza |
| 3 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/218520544 |
| 4 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/218520505 |
