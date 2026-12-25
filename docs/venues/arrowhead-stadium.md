# Arrowhead Stadium, Kansas City

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the Kansas City Chiefs, opened in 1972, and a venue of the 2026 World Cup. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 76,416 | Confirmed | 1 | 69,045 for the 2026 World Cup |
| Field with end zones | 109.73 × 48.77 (360 × 160 ft) | Confirmed |  | NFL rules |
| Outline of the stands | 250.7 × 242.2 | Calculated | 2 |  |
| Opening in the bowl | 128.5 × 76.1 | Calculated | 2 | At its widest |
| Direction of the field | 43° west of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the northwest goal and +Z to the northeast side.

| Parameter | Lower | Club | Upper | NorthTop | SouthTop | Status |
|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 13.1 | 45.1 | 51.1 | 68.7 | 68.7 | Estimated |
| Rows | 40 | 10 | 22 | 12 | 12 | Estimated |
| Angle | 22 | 28 | 36 | 36 | 36 | Estimated |
| First to last floor height | 1.2 to 13.7 | 16 to 19.8 | 23.5 to 35.7 | 36.3 to 42.6 | 36.3 to 42.6 | Estimated |
| Sections | 48 | 48 | 48 | 14 | 14 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 54 to 168 | 102 to 116 | 148 to 193 | 130 to 145 | 130 to 145 | Calculated |
| Seats | 32,380 | 10,492 | 25,604 | 3,778 | 3,778 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 76,032 seats, 0.5% fewer than 76,416. The rows were fitted to this total, so the match does not support them.
- The front is drawn as a rounded rectangle of 127 × 75 with a corner radius of 20, which is an estimate.
- **Check against the outline**: the seats span 237.4 × 204.6, inside the 250.7 × 242.2 on the map.
- NorthTop and SouthTop are extra rows of the upper deck along the northeast and southwest side. In reality the deck rises toward the sides in one smooth curve.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±45, 52, ±100] | Estimated | Banks above both sides, as in photos |

## 4. Not in the model

- The suites, the video boards and the roofs over the concourses. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with [an overview](https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_(Kansas_City).jpg) and [a photo from May 2025](https://commons.wikimedia.org/wiki/File:Arrowhead_world_cup_prep,_May_2025.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Lower bowl, club band and upper deck all around | Yes |
| Upper deck higher along the sides | Yes, in steps instead of a curve |
| Video boards | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Arrowhead Stadium | Wikipedia | https://en.wikipedia.org/wiki/Arrowhead_Stadium |
| 2 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/4587811 |
| 3 | Field | OpenStreetMap contributors | https://www.openstreetmap.org/way/65960009 |
