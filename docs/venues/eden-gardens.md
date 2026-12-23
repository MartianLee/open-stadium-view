# Eden Gardens, Kolkata

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

One of the oldest cricket grounds in India, renovated for the 2011 World Cup. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 68,000 | Confirmed | 1 |  |
| Boundary at the sides | 66 to 68 | Confirmed | 1 | The model uses 67 |
| Boundary behind the wickets | 76 to 78 | Confirmed | 1 | Not used, see below |
| Playing area | 144.0 × 143.2 | Calculated | 2 |  |
| Outer edge of the stands | 250.9 × 244.3 | Calculated | 3 |  |

## 3. Model parameters

+X points to the High Court end and -X to the Pavilion end. That this is north is an estimate, because the direction of the pitch was not measured.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 4.6 | 31.1 | Estimated |
| Rows | 41 | 30 | Estimated |
| Angle | 23 | 32 | Estimated |
| First to last floor height | 1.5 to 15.1 | 17.5 to 32 | Estimated |
| Sections | 48 | 40 | Estimated |
| C-value to the edge of the field, +Z side (mm) | -79 to -12 | 14 to 24 | Calculated |
| Seats | 39,932 | 28,572 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 68,504 seats, 0.7% more than 68,000. The rows were fitted to this total, so the match does not support them.
- The published 76 to 78 behind the wickets does not fit into the 144 between the stands on the map. The model uses a circle with a radius of 67 instead, so the boundary behind the wickets is an estimate and closer than published.
- The upper level leaves out about a quarter of the ring, as photos show open sky above the lower level there. Where the gap lies is an estimate.
- **Check against the outline**: the seats span 226.5 × 243.4, inside the 250.9 × 244.3 on the map.
- A negative C-value in the lower level means that a person in front can hide the boundary rope nearest to the seat, but not the middle of the field.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±88, 55, ±88] | Estimated | Photos show four towers |

## 4. Not in the model

- The roofs, the clubhouse, the light towers and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with photos from [before](https://commons.wikimedia.org/wiki/File:Eden_Gardens.jpg) and [after](https://commons.wikimedia.org/wiki/File:Eden_Gardens_after_renovations.jpg) the renovation on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Round ground close to the stands | Yes |
| Two levels, with only the lower one along part of the ring | Yes |
| Roofs, towers, screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Eden Gardens | Wikipedia | https://en.wikipedia.org/wiki/Eden_Gardens |
| 2 | Playing area | OpenStreetMap contributors | https://www.openstreetmap.org/way/260798698 |
| 3 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/3501020 |
