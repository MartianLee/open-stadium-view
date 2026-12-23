# Wimbledon Centre Court, London

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The main court of the Wimbledon Championships, in use since 1922, with a retractable roof since 2009. The model shows it open. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 14,979 | Confirmed | 1 |  |
| Court | 23.77 × 10.97 | Confirmed |  | Rules of Tennis, doubles court |
| Height of the roof above the court | 16 | Confirmed | 2 |  |
| Span of the roof trusses | 77 | Confirmed | 2 |  |
| Light on the court | Just over 3,000 lux | Confirmed | 3 | A forecast by the maker of the 2009 system. LED lights replaced it later |
| Outline of the building | 127.4 × 109.7 | Calculated | 4 | Its long side runs across the court |
| Direction of the court | 27° west of north | Calculated | 5 |  |

## 3. Model parameters

+X points to the north baseline and -X to the south baseline. Both levels are rectangles with cut corners that run all the way around.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 7 | 23.5 | Estimated |
| Rows | 19 | 21 | Estimated |
| Angle | 15 | 27 | Estimated |
| First to last floor height | 0.8 to 4.8 | 5.4 to 13.4 | Estimated |
| Sections | 28 | 36 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 1 to 4 | 107 to 173 | Calculated |
| Seats | 5,280 | 9,840 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.52, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 15,120 seats, 0.9% more than 14,979. The rows were fitted to this total, so the match does not support them.
- The first row is 7.0 from the sideline and 8.1 from the baseline. Both are estimated from photos.
- **Check against the outline**: the seats span 105.8 × 90.8, inside the 109.7 × 127.4 on the map. The last floor stays below the 16 of the roof.
- The low C-value of the lower level means that people in front come close to hiding the near sideline.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 3,000 lux on the court | Confirmed | 3 |
| Four lights at [±16, 16, ±12] | Estimated | On the frame of the roof |

## 4. Not in the model

- The roof, the Royal Box and the scoreboards. The size and position of the screens were not found, so the model has no obstacles.
- The gaps in the lower level for the entrances and the players.

## 5. Photo comparison

Compared by eye on 2026-12-23 with a [view of the court with the roof open](https://commons.wikimedia.org/wiki/File:Centre_Court_roof.jpg) and an [aerial photo](https://commons.wikimedia.org/wiki/File:London_Centre_Court_Wimbledon_(53284151591).jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Grass court with margins and cut corners | Yes |
| Shallow lower and steeper upper level | Yes |
| Royal Box, scoreboards, roof | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Centre Court | Wikipedia | https://en.wikipedia.org/wiki/Centre_Court |
| 2 | Wimbledon unveils Centre Court's sliding roof | Building | https://building.co.uk/news/wimbledon-unveils-centre-courts-sliding-roof/3138943.article |
| 3 | New Shots for Grand Slam Tennis | TV Technology | https://www.tvtechnology.com/miscellaneous/new-shots-for-grand-slam-tennis |
| 4 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/119502509 |
| 5 | Court | OpenStreetMap contributors | https://www.openstreetmap.org/way/1370859960 |
