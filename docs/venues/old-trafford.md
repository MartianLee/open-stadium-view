# Old Trafford, Manchester

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Manchester United since 1910 and the largest club football stadium in the United Kingdom. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 74,158 | Confirmed | 1 |  |
| Pitch | 105 × 68 | Confirmed | 1 |  |
| Sir Alex Ferguson (north) Stand | Three levels, about 26,000 | Confirmed | 1 |  |
| East stand | Two levels, nearly 12,000 | Confirmed | 1 |  |
| West stand (Stretford End) | Two levels | Confirmed | 1 |  |
| Sir Bobby Charlton (south) Stand | One level | Confirmed | 1 |  |
| Northwest and northeast corners | Second level since 2006 | Confirmed | 1 |  |
| Outline of the stadium | 249.8 × 197.1 | Calculated | 2 |  |
| Direction of the pitch | 70° east of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the east goal, -X to the west goal and +Z to the south stand.

| Parameter | Lower | Second | NorthThird | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 6.5 | 35.5 | 49.5 | Estimated |
| Rows | 46 | 28 | 26 | Estimated |
| Angle | 25 | 36 | 39 | Estimated |
| First to last floor height | 0.8 to 17 | 18.5 to 33.4 | 34 to 49.5 | Estimated |
| Sections | 56 | 40 | 18 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 23 to 125 | 84 to 130 | 61 to 82 | Calculated |
| Seats | 43,156 | 22,216 | 9,080 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.76, seat pitch of 0.47, eye height of 1.2 and a fill ratio of 0.92 are estimated.
- The model has 74,452 seats, 0.4% more than 74,158. The rows were fitted to this total, so the match does not support them.
- The front is 40.5 from the middle at the sides and 58 at the ends. Both are estimated from the map and photos.
- **Check against the outline**: the seats span 215.8 × 178, inside the 249.8 × 197.1 on the map.
- The published size of single stands was not used, because the levels of the model run on through the corners.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±48, 38, ±38] | Estimated | Along the edge of the roof |

## 4. Not in the model

- The roof and its supports, the executive boxes and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos from [Geograph](https://commons.wikimedia.org/wiki/File:Inside_Old_Trafford_Football_Stadium_-_geograph.org.uk_-_1777320.jpg) and [2006](https://commons.wikimedia.org/wiki/File:Old_Trafford_inside_20060726_1.jpg) and [2024](https://commons.wikimedia.org/wiki/File:2024_Super_League_Grand_Final_First_Inside_View_1.0.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Single low stand in the south, three levels in the north | Yes |
| Second level through both northern corners | Yes |
| Roof, boxes | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Old Trafford | Wikipedia | https://en.wikipedia.org/wiki/Old_Trafford |
| 2 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/way/99403577 |
| 3 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/165256230 |
