# Stade de France, Saint-Denis

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

France's national stadium, opened in 1998. The model shows the lower stand moved forward, with a rugby pitch. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 81,338 | Confirmed | 1 | Football and rugby. 77,083 for athletics |
| Lower stand | 25,000 | Confirmed | 1, 2 | Moves back 15 and then keeps 22,000 |
| Playing surface | 119 × 75 | Confirmed | 1 | 118.3 × 74.8 on the map (3) |
| Height of the roof | 42 | Confirmed | 2 | Other sources give 46 |
| Lights | 550 | Confirmed | 1 |  |
| Opening inside the lower stand | 163.4 × 102.9 | Calculated | 4 |  |
| Direction of the pitch | 11° west of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. All three levels are ellipses that run all the way around.

| Parameter | Lower | Middle | Upper | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 16.5 | 37.5 | 55.5 | Estimated |
| Rows | 29 | 25 | 23 | Estimated |
| Angle | 21 | 28 | 33 | Estimated |
| First to last floor height | 1.2 to 9.6 | 12.5 to 22.6 | 25.5 to 36.9 | Estimated |
| Sections | 44 | 52 | 60 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 82 to 181 | 87 to 128 | 105 to 136 | Calculated |
| Seats | 25,176 | 27,120 | 29,304 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.78 or 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 81,600 seats, 0.3% more than 81,338. The rows were fitted to this total, so the match does not support them.
- The pitch is 119 × 70. The length is that of the playing surface and includes the in-goal areas. The width is the most that the laws of rugby allow.
- **Check against the outline**: the seats span 277.4 × 217, inside the roof outline of 321.8 × 280.7 on the map (5). The last floor stays below the 42 of the roof.
- The lower stand has 25,176 seats in the model, 0.7% more than the confirmed 25,000.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±45, 41, ±42] | Estimated | Under the edge of the roof, which holds the 550 lights |

## 4. Not in the model

- The roof and the two large screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with a [photo from the 2024 Olympics](https://commons.wikimedia.org/wiki/File:Stade_de_France,_Olympics_2024.jpg) on Wikimedia Commons, which shows the layout for athletics. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three continuous oval levels | Yes |
| Lower stand close to the pitch | Not visible, because the photo shows the athletics layout |
| Roof, screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Stade de France | Wikipedia | https://en.wikipedia.org/wiki/Stade_de_France |
| 2 | Stade de France | PSS-archi | https://www.pss-archi.eu/immeubles/FR-93066-8263.html |
| 3 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/23608423 |
| 4 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/3009844 |
| 5 | Roof | OpenStreetMap contributors | https://www.openstreetmap.org/relation/3009843 |
