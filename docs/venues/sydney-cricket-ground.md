# Sydney Cricket Ground

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

A Test cricket ground with two heritage-listed pavilions among modern stands. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 48,000 | Confirmed | 1 |  |
| Victor Trumper Stand | 12,000 seats | Confirmed | 1 | Opened in 2008 |
| Light towers | 6 | Confirmed | 1 | Built in 1978 |
| Ground | 165.6 × 146.0 | Calculated | 2 |  |
| Direction of the ground | 16° west of north | Calculated | 2 |  |
| Order and ends of the stands | See the arcs in the code | Calculated | 2 |  |

## 3. Model parameters

+X points to the Paddington End, -X to the Randwick End and +Z to the east.

| Parameter | NorthernLower | NorthernMiddle | NorthernUpper | MembersLower | MembersUpper | LadiesLower | LadiesUpper | BrewongleLower | BrewongleUpper | ChurchillLower | ChurchillUpper | TrumperLower | TrumperUpper | OReillyLower | OReillyUpper | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 5.7 | 23.7 | 27.7 | 5.7 | 13.7 | 5.7 | 13.7 | 5.7 | 22.7 | 5.7 | 22.7 | 5.7 | 26.7 | 5.7 | 22.7 | Estimated |
| Rows | 28 | 8 | 23 | 14 | 9 | 14 | 9 | 26 | 20 | 26 | 18 | 36 | 30 | 26 | 18 | Estimated |
| Angle | 19 | 28 | 34 | 17 | 29 | 17 | 29 | 19 | 33 | 19 | 33 | 19 | 33 | 19 | 33 | Estimated |
| First to last floor height | 0.6 to 8.2 | 10.5 to 13.4 | 16.5 to 28.4 | 0.6 to 3.9 | 6.5 to 10.1 | 0.6 to 3.9 | 6.5 to 10.1 | 0.6 to 7.3 | 10.5 to 20.4 | 0.6 to 7.3 | 10.5 to 19.3 | 0.6 to 10.1 | 12.5 to 27.6 | 0.6 to 7.3 | 10.5 to 19.3 | Estimated |
| Sections | 16 | 16 | 16 | 5 | 5 | 4 | 4 | 10 | 10 | 7 | 7 | 12 | 12 | 9 | 9 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 10 to 39 | 26 to 31 | 22 to 35 | 5 to 12 | 9 to 12 | 5 to 12 | 9 to 12 | 8 to 30 | 69 to 111 | 8 to 30 | 72 to 111 | 6 to 30 | 62 to 112 | 8 to 30 | 72 to 111 | Calculated |
| Seats | 6,312 | 2,016 | 6,392 | 952 | 657 | 824 | 567 | 3,790 | 3,390 | 2,435 | 1,953 | 5,969 | 6,042 | 3,825 | 3,051 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 48,175 seats, 0.4% more than 48,000. The rows were fitted to this total, so the match does not support them.
- The boundary rope is drawn 5 inside the edge of the ground, 156 × 136. This is an estimate.
- Northern stands for the Messenger, Bradman and Noble stands.
- The Trumper stand has 12,011 seats in the model.
- From the last row at two stand ends, the neighboring stand hides up to about 11% of the ground. Elsewhere it is about 1% or less.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±85, 55, ±75] | Estimated | They stand for the six towers |

## 4. Not in the model

- The pillars, balconies and roofs of the two pavilions, the other roofs and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [ground](https://commons.wikimedia.org/wiki/File:Sydney_Cricket_Ground_crop.png) and [Bill O'Reilly Stand](https://commons.wikimedia.org/wiki/File:Sydney_Cricket_Ground,_Bill_O'Reilly_Stand_2021.jpg) and [Members Pavilion](https://commons.wikimedia.org/wiki/File:Sydney_Cricket_Ground_Members_Pavilion_3_January_2020.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Separate stands around an oval | Yes |
| Two small pavilions between larger stands | Yes, without their roofs and balconies |
| Roofs, screens | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Sydney Cricket Ground | Wikipedia | https://en.wikipedia.org/wiki/Sydney_Cricket_Ground |
| 2 | Ground | OpenStreetMap contributors | https://www.openstreetmap.org/way/4000006 |
