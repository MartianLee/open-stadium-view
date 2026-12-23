# Jamsil Baseball Stadium, Seoul

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly
- **Calculated**: derived arithmetically from other values
- **Estimated**: set to complete the model because no public figure was found, or read from a photo. Do not cite it as a measurement.

## 1. Summary

The home of the LG Twins and Doosan Bears from the 1980s until 2026. The last game was played on 2026-11-14, and a dome is due to replace it in 2032. The model shows the last season. The fence distances and the seat count are confirmed. Rows, angles, heights and the shape of the infield stands are estimated.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Opening, last game | 1982-07-15, 2026-11-14 | Confirmed | 1 | |
| Seats | 23,750 | Confirmed | 1, 2, 3 | 2022 to 2026. 30,500 at opening |
| Fence, left and right | 100 | Confirmed | 2, 3 | |
| Fence, left-center and right-center | 120 | Confirmed | 2 | |
| Fence, center | 125 | Confirmed | 1, 2, 3 | |
| Fence height | 2.6 | Confirmed | 2, 3 | A search excerpt gives 2.7 |
| Floors | Three above ground, one below | Confirmed | 2 | |
| Building area | 26,331 m² | Confirmed | 2 | |
| Bases, pitcher's plate | 27.43 (90 ft), 18.44 (60 ft 6 in) | Confirmed | 4 | Rules of the sport |
| Infield arc, mound, home circle | Radius 28.96, 2.74 and 3.96 | Estimated | | Usual rule-book values, not checked for this stadium |
| Warning track | 4.5 wide all around | Estimated | | |

## 3. Model parameters

The origin is the center of the circle that the outfield fence follows, not a point of the diamond. +X points from home plate to center field and +Z to right field.

**Fence**: a circle through both foul poles (100 from home, 45° to each side) and center field (125) has a radius of 73.2, with home plate 51.8 from its center (calculated). It passes 118.3 from home in left-center and right-center, measured 22.5° from the line to center field, 1.7 less than the published 120.

**Infield stands**: an octagon whose 45° corners run parallel to the foul lines. Foul ground is 20 wide (estimated), and the first row is 1 behind it (estimated).

| Parameter | `Lower` | `Upper` | `Left`, `Right` | Status |
|---|---|---|---|---|
| Sections | 24 | 28 | 9 each | Estimated |
| Rows | 25 | 15 | 18 | Estimated |
| Distance from the first row | 0 | 19 | 0 | Estimated |
| First-row floor height | 1 | 14 | 2.6 | Estimated |
| Rise per row | 0.36 | 0.52 | 0.40 | Estimated |
| Angle | 24.2 | 33.0 | 26.6 | Calculated |
| Seats | 10,902 | 7,694 | 2,619 each | Calculated |

- The row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and the fill ratios of 0.82 (infield) and 0.86 (outfield) are estimated.
- The model has 23,672 seats, 78 (0.3%) fewer than 23,750. The fill ratio was fitted to the total, so this match does not support the row counts.
- Section names are our own and differ from those on tickets.
- North is read from a satellite image, with center field at about 200° (estimated).

### Match lighting

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures, tower heights | Unknown | | |
| Average horizontal illuminance | 1,700 lux | Estimated | Not found. Borrowed from Michigan Stadium |
| Representative lights | Two at [88, 40, ±25], two at [0, 40, ±100] | Estimated | A photo shows two towers beyond the outfield and one near each foul pole |

## 4. Things that can block the view

The model has no obstacles, because no size and position was found for the nets, rails or pillars. The app therefore shows "No obstacles to check". The fence and foul poles are drawn but are not part of the verdict. The fence can hide the warning track from outfield seats.

The two end targets are home plate and a point 100 m from it toward center field, about where a center fielder stands (estimated).

## 5. Missing items

Not found: rows and seats by stand, angles, heights, width of the foul ground, roof size, position of the main scoreboard, illuminance.

Left out of the model: the roof over the upper infield deck, the scoreboard, the bullpens, the nets and the tables in front of some seats.

Ticket sellers' seating charts were not used.

## 6. Sources

All were accessed on 2026-12-22. Titles of Korean sources are translated, with the original in parentheses.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | From the first home run to the last out… 44 years of Jamsil Baseball Stadium (첫 홈런부터 마지막 아웃까지…잠실야구장, 44년의 명장면들) | Seoul Metropolitan Government | https://mediahub.seoul.go.kr/archives/2020312 |
| 2 | Jamsil Baseball Stadium | Wikipedia | https://en.wikipedia.org/wiki/Jamsil_Baseball_Stadium |
| 3 | Jamsil Baseball Stadium (잠실야구장) | Korean Wikipedia | https://ko.wikipedia.org/wiki/잠실야구장 |
| 4 | Baseball field | Wikipedia | https://en.wikipedia.org/wiki/Baseball_field |

## Photo comparison

Compared by eye on 2026-12-22 with a model view from a similar place. The photos were used for the layout, and anything read from them is marked as estimated. They are not stored in this repository.

Photos on Wikimedia Commons: [panorama from behind home plate, 2017](https://commons.wikimedia.org/wiki/File:Jamsil_Baseball_Stadium_panorama_(April_28_2017).jpg), [satellite image](https://commons.wikimedia.org/wiki/File:서울_잠실_야구장_(아리랑_2호)_(588).jpeg).

| Part | Photo | Model | Match |
|---|---|---|---|
| Infield stands | Two decks that wrap around home plate and end before the poles | Same | Yes |
| Outfield stands | One level on each side, open in center field | Same | Yes |
| Fence, diamond | Round dark fence, dirt infield with a grass square | Same | Yes |
| Shape of the infield stands | Rounded | Octagon with straight sides along the foul lines | Partly |
| Bullpens beside the infield stands | Cut into the corners near the poles | Left out | No |
| Roof, scoreboard, light towers | Present | Left out; the lights are plain dots | No |
