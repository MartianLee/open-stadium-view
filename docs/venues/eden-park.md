# Eden Park, Auckland

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The largest stadium in New Zealand and the site of the Rugby World Cup finals of 1987 and 2011. The model shows it for rugby, without temporary seats. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, rugby | 50,000 | Confirmed | 1, 2 | 60,000 with temporary seats, 42,000 for cricket |
| South stand | 21,600 seats, three levels | Confirmed | 1, 3 | 24,000 in the Wikipedia article |
| East stand | 8,300 | Confirmed | 3 | Figure for 2010 |
| Pitch with in-goal areas | 119.7 × 70.9 | Calculated | 4 |  |
| Direction of the pitch | 14° south of east | Calculated | 4 |  |
| Place of the stands | South from 44, north from 41, both to about 110 from the middle | Calculated | 5, 6 |  |

## 3. Model parameters

+X points to the east posts, -X to the west posts and +Z to the south stand.

| Parameter | SouthLower | SouthMiddle | SouthUpper | EastLower | EastUpper | NorthLower | NorthUpper | West | Status |
|---|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 9.5 | 30.5 | 37.5 | 9.5 | 29.5 | 24.5 | 38.5 | 14.5 | Estimated |
| Rows | 30 | 12 | 22 | 33 | 28 | 25 | 24 | 28 | Estimated |
| Angle | 21 | 29 | 35 | 22 | 32 | 22 | 32 | 27 | Estimated |
| First to last floor height | 0.8 to 9.5 | 12.5 to 17.4 | 21 to 32.5 | 0.8 to 11 | 12.6 to 26.1 | 0.8 to 8.5 | 11.5 to 23 | 0.8 to 11.6 | Estimated |
| Sections | 20 | 20 | 20 | 10 | 10 | 18 | 18 | 8 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 41 to 128 | 74 to 93 | 56 to 80 | 44 to 147 | 76 to 127 | 144 to 248 | 162 to 234 | 119 to 278 | Calculated |
| Seats | 9,296 | 4,258 | 8,674 | 3,790 | 4,243 | 7,826 | 8,400 | 3,632 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 50,119 seats, 0.2% more than 50,000. The rows were fitted to this total, so the match does not support them.
- The fronts are 45 from the middle on the south side and 60 on the north side. Both are estimated. The oval for cricket lies between them.
- The three south levels have 22,228 seats in the model, the two east levels 8,033 and the west stand 3,632.
- Wikipedia gives the east stand three levels. The model has two, as an aerial photo seems to show. The west stand is being rebuilt. The model shows a single block of seats like the one in an aerial photo from 2023.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±60, 45, ±65] | Estimated | No figure was found |

## 4. Not in the model

- The roofs, the boxes and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with an [aerial photo from 2023](https://commons.wikimedia.org/wiki/File:Eden_Park_Underwater_2023.jpg) and [a photo of the south stand](https://commons.wikimedia.org/wiki/File:Eden_Park,_Auckland,_South_Stand.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three levels in the south, wrapping toward the corners | Yes |
| Two levels in the north | Yes |
| Levels in the east | Uncertain, drawn as two |
| Separate block in the west | Yes |
| Roofs, screens | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Eden Park | Wikipedia | https://en.wikipedia.org/wiki/Eden_Park |
| 2 | Eden Park | Austadiums | https://www.austadiums.com/stadiums/stadiums.php?id=43 |
| 3 | Eden Park redevelopment | Bustler | https://bustler.net/news/1903 |
| 4 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/24726075 |
| 5 | South stand | OpenStreetMap contributors | https://www.openstreetmap.org/way/339478152 |
| 6 | North stand | OpenStreetMap contributors | https://www.openstreetmap.org/way/339478147 |
