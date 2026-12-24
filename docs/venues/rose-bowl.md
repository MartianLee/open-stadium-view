# Rose Bowl, Pasadena

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

An oval bowl from 1922, the venue of the Rose Bowl Game and the 1994 World Cup final. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 81,258 | Confirmed | 1 | From the 2026 guide of UCLA, as cited there. Older figures go up to 104,091 |
| Field | 109.7 × 48.8 | Confirmed | 1 | 360 × 160 ft with both end zones |
| Club seats in the pavilion | 1,200 | Confirmed | 1 |  |
| Opening in the bowl | 140.1 × 98.8 | Calculated | 2 |  |
| Outer edge with the pavilion | 273.3 × 241.0 | Calculated | 2 |  |
| Direction of the field | 7° west of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. The pavilion is on the west side, -Z.

| Parameter | Bowl | Pavilion | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 25 | 83 | Estimated |
| Rows | 75 | 6 | Estimated |
| Angle | 21 | 32 | Estimated |
| First to last floor height | 1 to 22.5 | 26 to 28.5 | Estimated |
| Sections | 48 | 12 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 70 to 218 | 228 to 237 | Calculated |
| Seats | 80,356 | 1,224 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.76 or 0.8, seat pitch of 0.457 or 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 81,580 seats, 0.4% more than 81,258. The rows were fitted to this total, so the match does not support them.
- The bowl uses benches with 0.457 (18 in) per person, as at Michigan Stadium.
- **Check against the outline**: the seats span 253.2 × 217.8, inside the 273.3 × 241.0 on the map. The front of the seats follows the opening on the map.
- Part of the south end is being turned into a club at field level. The model shows a complete bowl.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±60, 40, ±115] | Estimated | On the rim |

## 4. Not in the model

- The suites, the press box, the loge boxes and the video boards. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with an [aerial photo from 2018](https://commons.wikimedia.org/wiki/File:2018.06.17_Over_the_Rose_Bowl,_Pasadena,_CA_USA_0039_(42855669451)_(cropped).jpg) and a [panorama](https://commons.wikimedia.org/wiki/File:Rose_Bowl,_panorama.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| One oval bowl with a single slope | Yes |
| Pavilion above the west side | Yes, as one block of seats |
| Walkway through the lower rows | Left out |
| Video boards, press box | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Rose Bowl (stadium) | Wikipedia | https://en.wikipedia.org/wiki/Rose_Bowl_(stadium) |
| 2 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/1640891 |
| 3 | Field | OpenStreetMap contributors | https://www.openstreetmap.org/way/119369552 |
