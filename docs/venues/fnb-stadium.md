# FNB Stadium, Johannesburg

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

Also called Soccer City, the venue of the 2010 World Cup final and the largest stadium in Africa. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 94,736 | Confirmed | 1 |  |
| Pitch | 105 × 68 | Confirmed | 1 | 103.9 × 66.6 on the map (2) |
| Opening in the seating bowl | 127.1 × 95.8 | Calculated | 3 |  |
| Outer edge of the stands | 300.6 × 299.4 | Calculated | 3 |  |
| Direction of the pitch | 1° west of north | Calculated | 2 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. All three levels run all the way around.

| Parameter | Lower | Middle | Upper | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 13.9 | 44.9 | 54.4 | Estimated |
| Rows | 40 | 15 | 34 | Estimated |
| Angle | 22 | 29 | 33 | Estimated |
| First to last floor height | 1.5 to 14.4 | 18.5 to 24.8 | 28 to 45.2 | Estimated |
| Sections | 48 | 56 | 60 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 56 to 169 | 82 to 100 | 63 to 92 | Calculated |
| Seats | 34,316 | 16,668 | 43,852 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 94,836 seats, 0.1% more than 94,736. The rows were fitted to this total, so the match does not support them.
- The corner radius of 30 at the front is an estimate.
- **Check against the outline**: the seats span 261.8 × 230.4, inside the 300.6 × 299.4 on the map, which includes the building behind the stands.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±45, 52, ±40] | Estimated | Above the last row, under the roof |

## 4. Not in the model

- The roof, the suites and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with one [night photo of the 2010 closing ceremony](https://commons.wikimedia.org/wiki/File:Soccer_City_final_match_closing_ceremony.jpg) on Wikimedia Commons. It is dark, so this check is weak. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three rings of seats | Yes, as far as the rows of lights show |
| Rounded corners | Yes |
| Roof, suites, screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | FNB Stadium | Wikipedia | https://en.wikipedia.org/wiki/FNB_Stadium |
| 2 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/119208355 |
| 3 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/952173 |
