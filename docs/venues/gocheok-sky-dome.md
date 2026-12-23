# Gocheok Sky Dome, Seoul

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

South Korea's first domed ballpark, opened in 2015. The fence distances, the seat count and the brightness of the infield are published. Rows, angles and the shape of the stands were not found.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Seats today | 16,601 | Confirmed | 1, 4 | 16,744 in source 5 |
| Seats at the opening | 18,076 | Confirmed | 2 | Infield 11,657, infield tables 524, outfield 5,314, boxes 216, Diamond Club 304, wheelchair 38 and others |
| Foul poles / center field | 99 / 122 | Confirmed | 1, 2 |  |
| Fence | 4 | Confirmed | 2 | 3.8 in source 5 |
| Ground to roof | 67.59 | Confirmed | 2 |  |
| Nearest seats behind the catcher | 14 | Confirmed | 3 | Diamond Club |
| Main screen | 22.4 × 7.68 | Confirmed | 2, 4 | Its exact position was not found |
| Second screen | 10 × 6 | Confirmed | 4 | Added in 2016. Its exact position was not found |
| Outline of the building | 209.8 × 151.6 | Calculated | 6 |  |

## 3. Model parameters

+X points from home plate to center field and +Z to right field. The circle through both poles and center field has a radius of 73.1, with home plate 48.9 from its center.

| Parameter | Lower | LeftLine, RightLine | Upper | Outfield | Center | Status |
|---|---|---|---|---|---|---|
| Rows | 24 | 9 | 17 | 10 | 13 | Estimated |
| First to last floor height | 1.0 to 9.3 | 1.0 to 3.9 | 14.0 to 22.3 | 4.0 to 7.2 | 12.0 to 17.8 | Estimated |
| Sections | 22 | 3 each | 24 | 18 | 7 | Estimated |
| Seats | 5,838 | 333 each | 4,848 | 3,294 | 2,065 | Calculated |

- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.86 are estimated.
- Foul ground of 15 and a straight backstop 15 behind home plate are estimated from the 14 between the catcher and the nearest seats.
- The model has 16,665 seats, 0.4% more than 16,601. The outfield has 5,359 against the 5,314 of 2015. The rows were fitted to these numbers, so the match does not support them.
- **Check against the outline**: home plate to center field, the stands span about 188 of the 209.8 on the map. Near the poles the real building leaves room only for short stands, and the ends of the model still reach a few meters past its width.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 3,000 lux in the infield | Confirmed | City of Seoul (2), horizontal |
| 1,000 lux in the stands | Estimated | Photos show the stands darker than the field |
| Four lights at [±35, 42, ±35] and a 130 × 100 grid | Estimated | Photos show banks of lights on the ring around the skylight |

## 4. Not in the model

- The roof and its steel frame, the screens, the nets, the dugouts, boxes and tables. The position of the screens was not found, so the model has no obstacles.
- The real compass direction of the field. It has no effect indoors.

## 5. Photo comparison

Compared by eye on 2026-12-22 with photos on Wikimedia Commons: [from the outfield](https://commons.wikimedia.org/wiki/File:Gocheok_Sky_Dome_interior.jpg), [a WBSC Premier12 game](https://commons.wikimedia.org/wiki/File:Gocheok_Sky_Dome_inside_WBSC_Premier_12_2019.jpg) and [from the third-base side](https://commons.wikimedia.org/wiki/File:Gocheok_Skydome_Inside.JPG). The photos are not stored in this repository.

| Part | Match |
|---|---|
| Lower stands along the foul lines, short toward the poles | Yes |
| Upper level only behind home plate | Yes |
| One low outfield level, and a second block in center field | Yes |
| Rounded stands behind home plate | The model has a straight backstop and two corners |
| Roof, screens, large side windows | Left out |

## 6. Sources

All were accessed on 2026-12-22. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | 시설안내 고척스카이돔 | Seoul Facilities Corporation (operator) | https://www.sisul.or.kr/open_content/skydome/introduce/facility.jsp |
| 2 | 고척스카이돔 건립 | City of Seoul | https://news.seoul.go.kr/citybuild/archives/228715 |
| 3 | 고척스카이돔 | City of Seoul, Mediahub | https://mediahub.seoul.go.kr/archives/915463 |
| 4 | 고척스카이돔 | Wikipedia | https://ko.wikipedia.org/wiki/고척스카이돔 |
| 5 | Gocheok Sky Dome | Wikipedia | https://en.wikipedia.org/wiki/Gocheok_Sky_Dome |
| 6 | Building outline | OpenStreetMap contributors | https://www.openstreetmap.org/way/258637347 |
