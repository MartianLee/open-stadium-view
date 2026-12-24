# Signal Iduna Park (Westfalenstadion), Dortmund

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Borussia Dortmund and Germany's largest stadium, known for the Yellow Wall, its standing south stand. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, league matches | 81,365 | Confirmed | 1 | 66,099 for international matches, when everyone sits |
| South stand | 24,454 standing places in one level | Confirmed | 1, 2 |  |
| Pitch | 105 × 68 | Confirmed | 1 | 104.8 × 68.0 on the map (3) |
| Outline of the building | 239.5 × 193.9 | Calculated | 4 |  |
| Direction of the pitch | 8° west of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. 

| Parameter | Lower | Upper | South | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 5 | 29 | 5 | Estimated |
| Rows | 34 | 36 | 105 | Estimated |
| Angle | 25 | 34 | 32 | Estimated |
| First to last floor height | 1 to 12.5 | 16 to 33.5 | 1 to 35.3 | Estimated |
| Sections | 40 | 40 | 14 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 8 to 38 | 32 to 59 | 6 to 66 | Calculated |
| Seats | 23,792 | 33,194 | 24,742 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.52 or 0.75, seat pitch of 0.41 or 0.47, eye height of 1.2 (1.6 for the standing places) and a fill ratio of 0.9 or 0.92 are estimated.
- The model has 81,728 seats, 0.4% more than 81,365. The rows were fitted to this total, so the match does not support them.
- The south stand has 24,742 places in the model, 1.2% more than published. Its rows are 0.52 deep and its places 0.41 wide. Both are estimates chosen to reach that number.
- Standing places have an eye height of 1.6. The app draws them as seats, and the people in them sit, so what they hide is not right for a standing crowd.
- The front starts 6.5 from the goal line and 5 from the touchline, with a corner radius of 4. All are estimated from photos.
- **Check against the outline**: the seats span 223 × 179.3, inside the 239.5 × 193.9 on the map.
- The other stands also have some standing places. The model has only seats there.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±48, 40, ±36] | Estimated | Along the edge of the roof |

## 4. Not in the model

- The roof, the crash barriers of the south stand, the fences and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [empty stadium](https://commons.wikimedia.org/wiki/File:Leeres_Westfalenstadion.jpg), the [south stand](https://commons.wikimedia.org/wiki/File:Suedtribuene.jpg) and an [aerial photo](https://commons.wikimedia.org/wiki/File:Signal_iduna_park_stadium_dortmund_4.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| South stand as one steep level | Yes |
| Two levels on the other three sides | Yes |
| Filled corners | Yes |
| Roof, barriers | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Westfalenstadion | Wikipedia | https://en.wikipedia.org/wiki/Westfalenstadion |
| 2 | Signal Iduna Park | Wikipedia (German) | https://de.wikipedia.org/wiki/Signal_Iduna_Park |
| 3 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/17235988 |
| 4 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/relation/531985 |
