# Arthur Ashe Stadium, New York

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The main stadium of the US Open and the largest tennis stadium in the world. The model shows it **before the rebuild that started for the 2026 tournament**, with 23,771 seats. The capacity, the octagonal shape, the court and the roof opening are confirmed. No public source for row counts, angles, seats by level or the shape of the bowl was found, so the stand profile is estimated.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Opening | 1997 | Confirmed | 1 | Roof completed in 2016 |
| Capacity | 23,771 | Confirmed | 1 | Before the rebuild. 22,547 at opening |
| Luxury suites | 90 | Confirmed | 1 | At opening |
| Courtside seats | About 3,000 | Estimated | 4 | Seen only in search excerpts of news articles, which would not open |
| Shape | Octagon | Confirmed | 2 | The roof columns follow the octagonal shape of the stadium |
| Roof opening | 62,500 sq ft, or 250 × 250 ft (76.2 × 76.2) | Confirmed / Calculated | 2 | The area is confirmed; the square root gives the sides |
| Height of the roof braces | 125 ft (38.1) above ground | Confirmed | 2 | |
| Court | 23.77 × 10.97, singles 8.23 wide | Confirmed | 3 | |
| Service line, net | 6.40 from the net; 0.914 high in the middle | Confirmed | 3 | |
| Space around the court | 120 × 60 ft in total | Confirmed | 3 | General guidance, not a measurement of this stadium |

## 3. Model parameters

The origin is the center of the court. X runs between the baselines, with +X as north, and Z points east. The court runs roughly north to south, so the direction is estimated.

The plan is an octagon with 45° corners. The first courtside row is at half-widths of X 20 and Z 13 with a corner of 5, all estimated.

| Parameter | Courtside `Court` | Loge `Loge` | Promenade `Prom` | Status |
|---|---|---|---|---|
| Sections | 16 | 24 | 32 | Estimated |
| Rows | 12 | 20 | 18 | Estimated |
| Row depth | 0.85 | 0.85 | 0.80 | Estimated |
| Distance from the first courtside row | 0 | 13 | 31 | Estimated |
| First-row floor height | 1.2 | 9.5 | 20 | Estimated |
| Rise per row | 0.30 | 0.42 | 0.55 | Estimated |
| Angle | 19.4 | 26.3 | 34.5 | Calculated |
| Seat fill ratio | 0.83 | 0.90 | 0.90 | Estimated |

- The seat pitch of 0.5 and eye height of 1.2 are estimated, as in the other models.
- The model has 23,736 seats, 35 (0.1%) fewer than 23,771. The fill ratios were fitted to the total, so this match does not support the row counts.
- The two suite levels between the courtside and loge levels are left out. Their seats are part of the confirmed total, so the loge and promenade have slightly more seats than they should.
- The section names are our own and differ from those on tickets.

### Match lighting

| Item | Value | Status | Basis |
|---|---|---|---|
| System | LED sports lighting by Musco | Confirmed | 5 |
| Fixtures | Unknown | | |
| Average horizontal illuminance | 1,700 lux | Estimated | Not published. Borrowed from Michigan Stadium |
| Representative lights | Four at [±30, 36, ±38] | Estimated | Around the edge of the roof opening |

The roof stays open in the model, even in rain. In reality it closes.

## 4. Things that can block the view

The model has no obstacles, because no public size and position was found for the scoreboards or the rails. The app therefore shows "No obstacles to check". The net is drawn but is not part of the verdict.

## 5. Conflicts and missing items

- **Capacity**: search excerpts of 2026 articles give 23,933 seats, about 5,000 of them courtside, after the first stage of the rebuild. The work continues until 2027, so the earlier layout was used.
- **Not found**: seats and rows by level, angles, heights, overall dimensions, suite dimensions, scoreboard sizes, illuminance.

Ticket sellers' seating charts and photos of the view from seats were not used.

## 6. Sources

All were accessed on 2026-12-22.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Arthur Ashe Stadium | Wikipedia | https://en.wikipedia.org/wiki/Arthur_Ashe_Stadium |
| 2 | U.S. Open Stadium's new retractable roof | Building Design + Construction | https://bdcnetwork.com/us-open-stadiums-new-retractable-roof-showcases-innovative-problem-solving-its-design-and |
| 3 | Tennis court | Wikipedia | https://en.wikipedia.org/wiki/Tennis_court |
| 4 | U.S. Open's Arthur Ashe Stadium In Midst Of Major Remodel | Forbes (search excerpt only) | https://www.forbes.com/sites/timnewcomb/2026/08/26/us-opens-arthur-ashe-stadium-in-midst-of-major-remodel/ |
| 5 | Arthur Ashe Stadium | Musco Lighting | https://www.musco.com/we/project/ashe/ |

## Photo comparison

Compared by eye on 2026-12-22 with a model view from a similar place. The photos were only used as a check. No value in the model comes from them, and they are not stored in this repository.

Photos: [1](https://commons.wikimedia.org/wiki/File:Arthur_ashe_stadium_interior.jpg), [2](https://commons.wikimedia.org/wiki/File:Arthur_Ashe_Stadium_Retractable_Roof_Open_US_Open_Tennis.jpg) on Wikimedia Commons.

| Part | Photo | Model | Match |
|---|---|---|---|
| Plan | Octagon with cut corners | Same | Yes |
| Order of the levels | Courtside, two suite rings, loge, promenade | Same, but the suites are a blank wall | Partly |
| Lowest level | Clearly deeper, reaching up to the suites | 12 rows | No, too shallow |
| Step between loge and promenade | Low wall with entrances | Similar low wall without entrances | Partly |
| Roof, video boards | Present in the photo from after 2016 | Left out | No |
