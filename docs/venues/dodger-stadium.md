# Dodger Stadium, Los Angeles

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The largest ballpark in Major League Baseball, opened in 1962. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 56,000 | Confirmed | 1 | The limit in the use permit |
| Fence, foul poles | 100.6 (330 ft) | Confirmed | 1 |  |
| Fence, center | 121.9 (400 ft) | Confirmed | 1 | The wall is marked 395 ft |
| Fence, left- and right-center | 114.3 (375 ft) | Confirmed | 1 | The round fence of the model passes within 2.5 of it |
| Foul territory | About 20,000 sq ft | Confirmed | 1 |  |
| Outline of the building | 254 × 242 | Calculated | 2 |  |
| Direction of center field | About 26° east of north | Calculated | 2 | From the outfield pavilions |

## 3. Model parameters

+X points to center field and +Z to right field. The field is a circle through both poles and center field, cut off behind home plate and along the foul lines.

| Parameter | Field | Loge | Club | Reserve | Top | Left | Right | Status |
|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 1 | 20 | 30 | 31 | 46.5 | 2 | 2 | Estimated |
| Rows | 31 | 17 | 5 | 24 | 12 | 28 | 28 | Estimated |
| Angle | 14 | 24 | 29 | 32 | 36 | 27 | 27 | Estimated |
| First to last floor height | 0.8 to 6.8 | 9.5 to 15.3 | 17.5 to 19.3 | 22 to 33.5 | 36 to 42.4 | 2.6 to 13.4 | 2.6 to 13.4 | Estimated |
| Sections | 40 | 36 | 36 | 36 | 16 | 8 | 8 | Estimated |
| Seats | 14,710 | 9,600 | 2,872 | 15,002 | 4,338 | 4,952 | 4,952 | Calculated |

- No C-value is given, because the near edge of the field is foul ground beside the stands, not a line that matters for the game.
- Row depth of 0.8, seat pitch of 0.48, eye height of 1.2 and a fill ratio of 0.92 are estimated.
- The model has 56,426 seats, 0.8% more than 56,000. The rows were fitted to this total, so the match does not support them.
- The foul ground is 20 wide along the lines. In the real park it narrows toward the poles, which this shape cannot show, so the seats near the poles are farther from the field than they are in reality.
- The backstop is 16.8 behind home plate and the fence is 2.4 high. Both are estimated.
- The five decks are shorter toward the top, as in photos. The extent of each is an estimate.
- **Check against the outline**: the seats span 215.9 × 250, inside the 254 × 242 on the map as a box, but the two boxes are turned differently, so this is a rough check.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Lights at [95, 45, ±45] and [-45, 50, ±95] | Estimated | Tall banks in photos |

## 4. Not in the model

- The roofs of the pavilions, the suites and the two video boards. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with an [interior photo from 2024](https://commons.wikimedia.org/wiki/File:Dodger_Stadium_-_September_11,_2024.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Stacked decks behind home plate and along the lines | Yes |
| Two separate pavilions beyond the outfield | Yes |
| Pavilion roofs, video boards, light towers | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Dodger Stadium | Wikipedia | https://en.wikipedia.org/wiki/Dodger_Stadium |
| 2 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/way/1353249584 |
