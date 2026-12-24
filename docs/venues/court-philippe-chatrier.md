# Court Philippe-Chatrier, Paris

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The main court of Roland-Garros, rebuilt for 2019 with a retractable roof from 2020. The model shows it open. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 15,225 | Confirmed | 1, 2 | As of the rebuild. The table of the same article gives 15,000 |
| Court | 23.77 × 10.97 | Confirmed |  | Rules of Tennis, doubles court |
| Building | About 100 on each side, 26 high | Confirmed | 2 |  |
| Clay | 41.4 × 20.7 | Calculated | 3 |  |
| Outline with the roof | 109.7 × 108.3 | Calculated | 4 |  |
| Direction of the court | 21° east of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north baseline and -X to the south baseline. Both levels run all the way around.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 6 | 30 | Estimated |
| Rows | 29 | 10 | Estimated |
| Angle | 24 | 35 | Estimated |
| First to last floor height | 1.2 to 11.3 | 15.5 to 20.4 | Estimated |
| Sections | 28 | 32 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 14 to 54 | 90 to 108 | Calculated |
| Seats | 10,140 | 5,276 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 15,416 seats, 1.3% more than 15,225. The rows were fitted to this total, so the match does not support them.
- The front follows the edge of the clay on the map. The corner radius of 2.5 is an estimate.
- **Check against the outline**: the seats span 106.2 × 86.2, inside the 109.7 × 108.3 on the map, but the model is a little longer than the published 100 along the court.
- In a photo the upper level leaves out one end, where the boxes and the screen are. The model has seats there instead.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±34, 25, ±28] | Estimated | On the edge of the roof, as in a photo |

## 4. Not in the model

- The roof, the boxes and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with an [interior photo from 2023](https://commons.wikimedia.org/wiki/File:Court_Philippe_Chatrier_2023_cropped.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Clay court close to steep stands | Yes |
| Deep lower and shorter upper level | Yes, but the upper level runs all the way around |
| Boxes, screens, roof | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Stade Roland Garros | Wikipedia | https://en.wikipedia.org/wiki/Stade_Roland_Garros |
| 2 | Court Philippe-Chatrier | Wikipedia (French) | https://fr.wikipedia.org/wiki/Court_Philippe-Chatrier |
| 3 | Clay | OpenStreetMap contributors | https://www.openstreetmap.org/way/1188780871 |
| 4 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/relation/11004030 |
