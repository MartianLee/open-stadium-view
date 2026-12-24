# Lanxess Arena, Cologne

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

Germany's largest event hall, opened in 1998, and the venue of handball's Champions League finals since 2010. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, handball | 19,500 | Confirmed | 1 | 20,000 for concerts, 18,500 for ice hockey |
| Lower level | About 7,000 | Confirmed | 2 |  |
| Building | 140 × 120 | Confirmed | 2 | 146.8 × 121.9 on the map (3) |
| Height of the hall | 42 at the highest point | Confirmed | 2 |  |
| Largest floor area | 84 × 52 | Confirmed | 2 |  |
| Court | 40 × 20 | Confirmed |  | Rules of handball |

## 3. Model parameters

+X points to one goal and -X to the other. The directions are named Goal 1 and Goal 2.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 4.5 | 23 | Estimated |
| Rows | 20 | 23 | Estimated |
| Angle | 22 | 35 | Estimated |
| First to last floor height | 0.8 to 6.9 | 12 to 24.3 | Estimated |
| Sections | 28 | 36 | Estimated |
| C-value to the edge of the field, +Z side (mm) | -6 to -2 | 62 to 105 | Calculated |
| Seats | 6,828 | 12,992 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 19,820 seats, 1.6% more than 19,500. The rows were fitted to this total, so the match does not support them.
- The first row is 4.5 from the sideline and 5 from the goal line, with a corner radius of 5. All are estimated from a photo.
- **Check against the outline**: the seats span 123 × 102, inside the 146.8 × 121.9 on the map.
- The lower level has 6,828 seats in the model, 2.5% fewer than the published 7,000.
- A C-value of about zero in the lower level means that people in front come close to hiding the near sideline.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,500 lux on the court | Estimated | The same as KSPO Dome |
| 500 lux in the stands | Estimated | Darker than the court, as in a photo |
| Four lights at [±14, 28, ±14] | Estimated | Below the 42 of the hall |

## 4. Not in the model

- The scoreboard above the court. Photos show one, but neither its size nor its height was found, so the model has no obstacles.
- The boxes between the levels and the movable seats behind the goals.

## 5. Photo comparison

Compared by eye on 2026-12-24 with one [interior photo](https://commons.wikimedia.org/wiki/File:Koelnarena_inside.jpg) on Wikimedia Commons, which shows a handball game when the hall was still called Kölnarena. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Lower level close to the court, larger upper level | Yes |
| Rings of boxes between the levels | Only as a gap |
| Scoreboard | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Lanxess Arena | Wikipedia | https://en.wikipedia.org/wiki/Lanxess_Arena |
| 2 | Lanxess Arena | Wikipedia (German) | https://de.wikipedia.org/wiki/Lanxess_Arena |
| 3 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/7827669 |
