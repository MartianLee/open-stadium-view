# Principality Stadium, Cardiff

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

Wales's national stadium, opened in 1999 as the Millennium Stadium. The seats on each level are published by the stadium. Rows, angles and the distance to the pitch were not found.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 73,931 | Confirmed | 1, 2 |  |
| Lower / middle / upper level | 23,154 / 15,626 / 35,151 | Confirmed | 1, 2 | They add up to 73,931 |
| Pitch area | 120 × 79 | Confirmed | 1 |  |
| Levels | 3, and 2 in the north stand | Confirmed | 2 |  |
| Roof opening | 105 × 80 | Confirmed | 1 | The roof can be closed |
| Pitch | 111.6 × 73.6 | Calculated | 3 |  |
| Direction of the pitch | 26° west of north | Calculated | 3 |  |
| Outline of the stadium | 226.5 × 199.2 | Calculated | 3 |  |
| Posts | 5.6 apart, crossbar at 3 | Confirmed | 4 | Laws of rugby |

## 3. Model parameters

+X points to the north posts and +Z to the east stand. The field is 112 long with try lines 100 apart, and 70 wide, the most the laws allow.

| Parameter | Lower | Middle | Upper | Status |
|---|---|---|---|---|
| Distance from the touchline to the front of the level | 6.0 | 24.5 | 31.5 | Estimated |
| Rows | 29 | 16 | 40 | Estimated |
| Angle | 22.4 | 31.0 | 36.9 | Estimated |
| First to last floor height | 1.0 to 10.2 | 13.5 to 20.7 | 22.5 to 45.9 | Estimated |
| Sections | 44 | 48 | 44 | Estimated |
| C-value to the touchline (mm) | 12 to 49 | 5 to 7 | 3 to 6 | Calculated |
| Seats | 22,724 | 15,644 | 34,946 | Calculated |

- The C-value is how far the sight line to the near touchline passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and fill ratios of 0.862, 0.895 and 0.915 are estimated.
- The model has 73,314 seats, 0.8% fewer than 73,931. The rows were fitted to the seats per level, so this match does not support them.
- Source 2 says that the north stand has two levels but not which one is missing. The model leaves out the upper one.
- **Check against the outline**: the upper level ends 98.5 from the center along Z, or 197 side to side, just inside the 199.2 on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | No figure was found. The same as Wembley Stadium |
| Four lights at [±35, 45, ±55] | Estimated | Photos show rows of lights under the roof |

## 4. Not in the model

- The roof, its four masts, the boxes between the levels and the screens. The size and position of the screens were not found, so the model has no obstacles.
- The posts are drawn 16 high, an estimate. They are not part of the view check.

## 5. Photo comparison

Compared by eye on 2026-12-22 with photos on Wikimedia Commons: [the empty bowl](https://commons.wikimedia.org/wiki/File:Inside_the_Millennium_Stadium,_Cardiff.jpg) and [a 2012 Olympic football match](https://commons.wikimedia.org/wiki/File:Millennium_Stadium_(7725896050).jpg). The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three levels, the upper one the deepest | Yes |
| Stands close to the pitch with tight corners at the front | Yes |
| Upper level missing at the north end | Not visible in the photos |
| Roof, screens, boxes | Left out |

## 6. Sources

All were accessed on 2026-12-22. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Facts and Figures | Principality Stadium | https://www.principalitystadium.wales/information/facts-and-figures/ |
| 2 | Millennium Stadium | Wikipedia | https://en.wikipedia.org/wiki/Millennium_Stadium |
| 3 | Pitch and stadium outlines | OpenStreetMap contributors | https://www.openstreetmap.org/way/1287359789 , https://www.openstreetmap.org/way/1287329038 |
| 4 | Rugby union | Wikipedia | https://en.wikipedia.org/wiki/Rugby_union |
