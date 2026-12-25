# Tokyo Dome

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the Yomiuri Giants, opened in 1988 under a roof held up by air. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity, baseball | About 43,500 | Confirmed | 1 | About 55,000 at most |
| Fence, foul poles | 100 | Confirmed | 1 |  |
| Fence, center | 122 | Confirmed | 1 |  |
| Fence, gaps | 110 | Confirmed | 2 | Not used |
| Fence height | 4 | Confirmed | 1 | 4.24 with the net (2) |
| Highest point of the roof | 61.69 above the field | Confirmed | 1 | 56.19 above the ground outside |
| Outline of the building | 196.3 × 195.8 | Calculated | 3 | A rounded square, up to 216.0 × 215.2 along its diagonals |

## 3. Model parameters

+X points to center field and +Z to right field. The field is an oval through both poles and center field, cut off behind home plate and along the foul lines. How round the oval is, is an estimate.

| Parameter | Lower | Upper | Outfield | Status |
|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 1 | 18 | 2 | Estimated |
| Rows | 36 | 20 | 30 | Estimated |
| Angle | 19 | 37 | 24 | Estimated |
| First to last floor height | 0.8 to 10.3 | 15 to 26.4 | 4.1 to 14.5 | Estimated |
| Sections | 40 | 36 | 24 | Estimated |
| Seats | 17,756 | 11,304 | 14,078 | Calculated |

- No C-value is given, because the near edge of the field is foul ground beside the stands, not a line that matters for the game.
- Row depth of 0.8, seat pitch of 0.46, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 43,138 seats, 0.8% fewer than 43,500. The rows were fitted to this total, so the match does not support them.
- The foul ground is 15 wide, which the shape behind home plate needs. The real foul ground is narrower along the lines, so the seats there are farther from the field than they are in reality.
- **Check against the outline**: the seats span 199.2 × 211.9, inside the 216.0 × 215.2 of the building along its diagonals. That home plate and center field lie on a diagonal is an estimate.
- The outfield stand really runs on to the infield stands. The model leaves a gap there, because the seats beside it would hide center field from each other.
- The ends of the first and last row of every section lose up to about 13% of the field behind the fence and the neighboring stands.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 3,000 lux | Estimated | Borrowed from Gocheok Sky Dome. Not a figure for this venue |
| 1,000 lux in the stands | Estimated |  |
| Lights 50 above the field | Estimated | Below the roof |

## 4. Not in the model

- The roof, the suites and the screens above center field. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with an [interior photo from 2015](https://commons.wikimedia.org/wiki/File:Tokyo_Dome,_April_11,_2015.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Two levels around the infield | Yes |
| One stand around the outfield behind a high fence | Yes |
| Rounded infield stands | Simplified to straight sides with 45° corners |
| Roof, screens | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Tokyo Dome | Tokyo Dome Corporation | https://www.tokyo-dome.co.jp/dome/about/ |
| 2 | 東京ドーム | Wikipedia (Japanese) | https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E3%83%89%E3%83%BC%E3%83%A0 |
| 3 | Building | OpenStreetMap contributors | https://www.openstreetmap.org/way/577764996 |
