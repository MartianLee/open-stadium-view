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

| Parameter | Courtside `Court` | Suites `SuiteA` | Suites `SuiteB` | Loge `Loge` | Promenade `Prom` | Status |
|---|---|---|---|---|---|---|
| Sections | 16 | 45 | 45 | 24 | 32 | Estimated, except that the suites add up to the confirmed 90 |
| Rows | 18 | 3 | 3 | 14 | 18 | Estimated |
| Row depth | 0.85 | 0.85 | 0.85 | 0.85 | 0.80 | Estimated |
| Distance from the first courtside row | 0 | 16.5 | 17.5 | 19.5 | 32.5 | Estimated |
| First-row floor height | 1.2 | 7.2 | 10.6 | 14 | 20.5 | Estimated |
| Rise per row | 0.30 | 0.35 | 0.35 | 0.42 | 0.55 | Estimated |
| Angle | 19.4 | 22.4 | 22.4 | 26.3 | 34.5 | Calculated |
| Seats | 4,708 | 1,080 | 1,080 | 6,240 | 10,688 | Calculated |

- The order of the levels and their rough depth follow photos (see the photo comparison). A photo shows about 17 to 20 courtside rows, 3 rows in each suite ring and 14 loge rows.
- The seat pitch of 0.5, eye height of 1.2 and seat fill ratio of 0.8 are estimated.
- The model has 23,584 seats, 187 (0.8%) fewer than 23,771. The promenade rows and the fill ratio were fitted to the total, so this match does not support them. The photo shows more than 20 promenade rows, but that would give too many seats at this seat pitch.
- The courtside level has more seats than the roughly 3,000 in a news excerpt (4). That number may cover only part of the level.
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

Ticket sellers' seating charts were not used. Photos were used only for the layout, as described below.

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

First compared on 2026-12-22, when the lowest level was too shallow and the suites were missing. The model was then revised with the photos as a reference and compared again on the same day. Values read from the photos are marked as estimated. The photos are not stored in this repository.

Photos: [1](https://commons.wikimedia.org/wiki/File:Arthur_ashe_stadium_interior.jpg), [2](https://commons.wikimedia.org/wiki/File:Arthur_Ashe_Stadium_Retractable_Roof_Open_US_Open_Tennis.jpg) on Wikimedia Commons.

| Part | Photo | Model | Match |
|---|---|---|---|
| Plan | Octagon with cut corners | Same | Yes |
| Order of the levels | Courtside, two suite rings, loge, promenade | Same | Yes |
| Lowest level | Reaches up to the suites | Same | Yes |
| Suites | Two rings divided into rooms | Two rings of open seats without walls | Partly |
| Step between loge and promenade | Low wall with entrances | Similar low wall without entrances | Partly |
| Promenade | More than 20 rows | 18 rows | Partly |
| Roof, video boards | Present in the photo from after 2016 | Left out | No |
