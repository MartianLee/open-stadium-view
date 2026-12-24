# Hanshin Koshien Stadium, Nishinomiya

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The oldest home park in Japanese professional baseball, opened in 1924, and the home of the national high school baseball championships. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 47,400 | Confirmed | 1, 2 | Since 2023. 43,359 for professional games |
| Outfield seats | 19,043 | Confirmed | 1 | Figure for 2016 to 2019 |
| Fence, foul poles | 95 | Confirmed | 1, 2 |  |
| Fence, center | 118 | Confirmed | 1, 2 |  |
| Rows and height of the infield stand | 50 and 14.3 | Confirmed | 1 | Published for the stands of 1924 and 1929 |
| Height of the light towers | 44 | Confirmed | 1 | Four towers and two rows of lights on the roof, 756 LED lights |
| Outline of the stands | 222 × 225 | Calculated | 3 | From home plate to center field, and across |
| Backstop | 20 | Calculated | 3 |  |
| Direction of center field | South | Calculated | 3 |  |

## 3. Model parameters

+X points to center field and +Z to right field. The field is a circle through both poles and center field, cut off behind home plate and along the foul lines.

| Parameter | Infield | AlpsRight | AlpsLeft | Outfield | Status |
|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 1 | 2 | 2 | 2 | Estimated |
| Rows | 50 | 50 | 50 | 40 | Estimated |
| Angle | 20 | 20 | 20 | 21 | Estimated |
| First to last floor height | 0.8 to 14.8 | 2.4 to 16.4 | 2.4 to 16.4 | 2.8 to 14.5 | Estimated |
| Sections | 44 | 3 | 3 | 24 | Estimated |
| Seats | 24,640 | 2,127 | 2,127 | 19,056 | Calculated |

- No C-value is given, because the near edge of the field is foul ground beside the stands, not a line that matters for the game.
- Row depth of 0.8, seat pitch of 0.435 or 0.48, eye height of 1.2 and a fill ratio of 0.94 are estimated.
- The model has 47,950 seats, 1.2% more than 47,400. The rows were fitted to this total, so the match does not support them.
- The 50 rows are a published figure for the old stands, but that today's stands still have them is an assumption. The other row counts are estimates.
- The foul ground is 15 wide along the lines, about the average on the map. In the real park it narrows toward the poles.
- The Alps blocks stand for the part of the infield stand beyond the foul poles. In reality the Alps stands begin nearer to home plate.
- **Check against the outline**: the seats span 212.2 × 222.7, inside the 222 × 225 on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Lights at [±60, 44, ±90] | Estimated | The height is confirmed, the positions are estimates |

## 4. Not in the model

- The roof over the infield and its pillars, the scoreboard (13 × 31.6) and the boards. Their exact positions were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [2009 final](https://commons.wikimedia.org/wiki/File:Summer_Koshien_2009_Final.jpg) and of the [stands](https://commons.wikimedia.org/wiki/File:Hanshin_Koshien_Stadium_2009_(1).jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| One continuous level around the field | Yes, with narrow gaps between the blocks |
| Large outfield stands | Yes |
| Roof over the infield | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | 阪神甲子園球場 | Wikipedia (Japanese) | https://ja.wikipedia.org/wiki/%E9%98%AA%E7%A5%9E%E7%94%B2%E5%AD%90%E5%9C%92%E7%90%83%E5%A0%B4 |
| 2 | Koshien Stadium | Wikipedia | https://en.wikipedia.org/wiki/Koshien_Stadium |
| 3 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/relation/9845926 |
