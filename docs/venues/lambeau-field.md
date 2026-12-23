# Lambeau Field, Green Bay

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the Green Bay Packers since 1957: one deep bowl of benches with club levels above it. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 81,441 | Confirmed | 1 |  |
| Field | 109.7 × 48.8 | Confirmed | 1 | 360 × 160 ft with both end zones |
| Seats added above the south end in 2013 | About 7,000 | Confirmed | 2 | Of these, about 1,000 are benches at the north end |
| Opening in the bowl | 137.9 × 78.7 | Calculated | 3 |  |
| Direction of the field | North to south | Confirmed | 1 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. 

| Parameter | Bowl | Club | Terrace | SouthA | SouthB | SouthC | SouthD | Status |
|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 15 | 59.5 | 62.5 | 59.5 | 61 | 62.5 | 64 | Estimated |
| Rows | 57 | 10 | 7 | 4 | 3 | 3 | 13 | Estimated |
| Angle | 22 | 32 | 35 | 32 | 35 | 37 | 38 | Estimated |
| First to last floor height | 1.2 to 18 | 20.5 to 25 | 29.5 to 32.8 | 20.5 to 22 | 26 to 27.1 | 31.5 to 32.7 | 37 to 44.4 | Estimated |
| Sections | 44 | 36 | 36 | 14 | 14 | 14 | 14 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 48 to 173 | 188 to 207 | 148 to 158 | 202 to 207 | 191 to 193 | 180 to 182 | 127 to 144 | Calculated |
| Seats | 57,752 | 9,280 | 6,638 | 1,144 | 864 | 882 | 4,044 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.76 or 0.8, seat pitch of 0.457 or 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 80,604 seats, 1.0% fewer than 81,441. The rows were fitted to this total, so the match does not support them.
- The bowl uses benches with 0.457 (18 in) per person, as at Michigan Stadium. The corner radius of 26 is an estimate.
- The four south levels have 6,934 seats. The benches at the north end are not modeled apart, so all of the roughly 7,000 are in the south.
- **Check against the outline**: the opening follows the map. The building is 375.6 × 303.6 on the map and includes the atrium, so it does not limit the stands, which span 249.7 × 184.2.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±45, 45, ±95] | Estimated | Banks above both sides in photos |

## 4. Not in the model

- The suites and the video boards at both ends. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with a [panorama](https://commons.wikimedia.org/wiki/File:Lambeau_Field_panorama.jpg) and a [photo of the south end](https://commons.wikimedia.org/wiki/File:Lambeau_South_End_Zone_Expansion.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| One continuous bowl with rounded corners | Yes |
| Four levels above the south end | Yes |
| Club levels above the sides | Simplified to two levels that also cover the north end |
| Video boards, suites | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Lambeau Field | Wikipedia | https://en.wikipedia.org/wiki/Lambeau_Field |
| 2 | South end zone expansion nearing finish line | Green Bay Packers | https://www.packers.com/news/south-end-zone-expansion-nearing-finish-line-9890693 |
| 3 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/7876388 |
