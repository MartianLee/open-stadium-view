# Estadio Azteca, Mexico City

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

A World Cup venue in 1970, 1986 and 2026, called Estadio Banorte for sponsorship reasons. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 87,523 | Confirmed | 1 | A lower figure of 80,824 was given for the 2026 World Cup |
| Pitch | 105 × 68 | Confirmed | 1 | 108.0 × 71.4 on the map (2) |
| Outline of the building | 261.2 × 228.2 | Calculated | 3 |  |
| Direction of the pitch | 6° east of north | Calculated | 2 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. All levels run all the way around.

| Parameter | Lower | Box | Upper | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 13 | 35 | 37 | Estimated |
| Rows | 30 | 4 | 51 | Estimated |
| Angle | 19 | 29 | 32 | Estimated |
| First to last floor height | 1.8 to 9.9 | 14 to 15.3 | 19 to 44 | Estimated |
| Sections | 44 | 60 | 60 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 37 to 95 | 100 to 104 | 33 to 66 | Calculated |
| Seats | 24,740 | 3,360 | 60,256 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.8 or 0.9 are estimated.
- The model has 88,356 seats, 1.0% more than 87,523. The rows were fitted to this total, so the match does not support them.
- The front starts 12.5 from the goal line, and its corner radius is 32. Both are estimated from photos.
- **Check against the outline**: the seats span 258.8 × 222.8, just inside the 261.2 × 228.2 on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±45, 52, ±40] | Estimated | Above the last row, under the roof |

## 4. Not in the model

- The roof, most of the boxes and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with a [panorama](https://commons.wikimedia.org/wiki/File:Panorama_Estadio_Azteca_Norte.png) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Shallow lower level around a wide margin | Yes |
| Dark band of boxes | One narrow level stands for it |
| One deep upper level all around | Yes |
| Roof, screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Estadio Azteca | Wikipedia | https://en.wikipedia.org/wiki/Estadio_Azteca |
| 2 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/118934909 |
| 3 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/4758704 |
