# Seoul World Cup Stadium (Sangam)

Researched on 2026-12-18. Lengths are in meters and angles in degrees (°).

Labels
- **Confirmed**: the source gives the value as is. Values seen in only one place are marked "single source" in the notes.
- **Calculated**: derived only from confirmed values.
- **Estimated**: set for modeling because no basis was found. Not a measurement.

## 1. Summary

A two-level football stadium with straight stands arranged in an octagon. It has 66,704 seats in total and a 105 × 68 pitch. The first row is 11 m from the touchline and 17 m from the goal line, and 16 masts hold up the roof. **No public source giving the angle, row count or step height of each level was found. These values are estimates worked back from floor levels and seat counts.**

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Name / location | Seoul World Cup Stadium / Mapo-gu, Seoul | Confirmed | 1, 4 | Commonly called Sangam |
| Opening | 2001-11-10 | Confirmed | 7, 8 | A paper in the October 2001 issue announced the completion ceremony for November 11 (4) |
| Use | Football only | Confirmed | 4 | No running track |
| Current total seats | 66,704 | Confirmed | 1, 2, 3 | Includes VIP, press and skybox seats |
| Before February 2014 | 66,806 | Confirmed | 7, 8 | 102 fewer after table seats were installed |
| For the 2002 World Cup | 64,628 | Confirmed | 4 | 61,421 general + 816 VIP + 2,391 media. Single source |
| Pitch (to the touchlines) | 105 × 68 | Confirmed | 2 | |
| Turf | 117 × 78 | Confirmed | 2, 7 | |
| Touchline → stands | 11 | Confirmed | 9 | Article by a citizen reporter in a City of Seoul outlet. Single source; the measuring points are not given |
| Goal line → stands | 17 | Confirmed | 9 | Same as above |
| Overall outline | 304 × 279 | Confirmed | 1, 3 | Elliptical. Appears to be the size of the building with its lower facilities, **not the size of the seating bowl** |
| Highest point | 49.4 | Confirmed | 1, 3 | The reference ground level and the part that is highest are not given |
| Floors | 1 below ground, 6 above | Confirmed | 1, 4 | |
| Seating levels | 2 (lower and upper) | Confirmed | 5, 7 | |
| Seating plan | Straight stands in an octagon with cut corners | Confirmed | 4 | The architect explains the straight stands. The octagon was confirmed only as a shape in the published plan, and no dimensions were measured |
| Structural module | 9.3 × 11.2 | Confirmed | 5 | Single source |
| Roof area | 40,890 to 40,950 m² | Confirmed | 6, 10 | |
| Seats covered by the roof | About 90% | Confirmed | 1, 8 | |
| Roof support | 16 masts, 44 radial trusses (40 to 90 long) | Confirmed | 6, 10 | The number and length of the trusses are only in 6 |

### Floor levels (values printed on the section in source 5)

| Floor | Elevation EL | Height above the pitch | Status |
|---|---|---|---|
| Basement 1 | 11.60 | −1.6 | EL confirmed / height estimated |
| 1 | 16.70 | 3.5 | Same |
| 2 | 21.50 | 8.3 | Same |
| 3 | 26.30 | 13.1 | Same |
| 4 | 29.70 | 16.5 | Same |
| 5 | 33.40 | 20.2 | Same |
| 6 | 46.66 | 33.46 | Same |

Heights above the pitch subtract a pitch elevation **estimated at 13.2**. The first-floor plan in source 4 shows the pitch elevation, but the scan is legible only up to "13". Depending on the decimals, all heights shift together by up to about 0.8 m.

## 3. By level

| Item | Lower | Status | Upper | Status |
|---|---|---|---|---|
| Seats | 30,566 | Confirmed (7) | 34,000 | Confirmed (7) |
| West (W) | 7,867 | Confirmed (7) | 9,380 | Confirmed (7) |
| East (E) | 9,335 | Confirmed (7) | 9,671 | Confirmed (7) |
| North (N) | 6,682 | Confirmed (7) | 7,475 | Confirmed (7) |
| South (S) | 6,682 | Confirmed (7) | 7,474 | Confirmed (7) |
| Rows | 33 | Estimated | 27 | Estimated |
| Row depth | 0.80 | Estimated | 0.80 | Estimated |
| Rise per row | 0.3625 | Estimated | 0.51 | Estimated |
| Angle | 24.4 | Estimated | 32.5 | Estimated |
| First-row floor height (above the pitch) | 1.5 | Estimated | 20.2 | Estimated |
| Last-row floor height | 13.1 | Estimated | 33.46 | Estimated |
| First-row horizontal distance (from the first row of the bowl) | 0 | Reference | 27.4 | Estimated |
| Last-row horizontal distance | 25.6 | Estimated | 48.2 | Estimated |

- The Wikipedia table is the only source of seats by level and direction. Its total of 64,566 plus 2,138 others (VIP, press, skyboxes and so on) equals the official total of 66,704, but no independent source confirmed the breakdown.
- It is not stated which direction the corner seats are counted in.
- Between the lower and upper levels (floors 3 to 5, 7.1 high) are a concourse and a skybox floor. The floor levels are confirmed (5), but the exact layout of the boxes is not. There are 56 skyboxes with 12 to 29 seats each (1, 3).

### Section names (confirmed, source 11)

Based on the section selection list in the operator's seating guide. I and O are not used.

| Direction | Sections | Count |
|---|---|---|
| North N | A to P | 14 |
| South S | A to P | 14 |
| East E | A to T | 18 |
| West W | A to X | 22 |

68 in total (calculated). Seats and rows by section, and which sections are lower or upper, were not found.

## 4. Recommended model parameters

Coordinates: the origin is the center of the pitch, X is the long axis between the goals, Y is up and Z is across. The pitch surface is at Y = 0. **+X is north and +Z is east** (right-handed). The real long axis is slightly off true north, but this is ignored.

### 4.1 Plan

The first row is an octagon with corners cut at 45°, and back rows offset the same shape outward in parallel. `d` is the horizontal distance outward from the first row.

| Parameter | Value | Status | Derivation |
|---|---|---|---|
| field.length × width | 105 × 68 | Confirmed | |
| First-row halfX | 69.5 | Calculated | 52.5 + 17 |
| First-row halfZ | 45.0 | Calculated | 34 + 11 |
| First-row corner chamfer c0 | 20.0 | Estimated | Chosen so that seats by level match the perimeter |
| halfX, halfZ at d | 69.5 + d, 45 + d | Calculated | Parallel offset |
| Chamfer c(d) at d | 20 + 0.5858 d | Calculated | Parallel offset of a 45° octagon |
| Perimeter P(d) at d | 411.14 + 6.6274 d | Calculated | 4(halfX + halfZ) − 2.3431 c |

The vertices (in one quadrant) are `(halfX − c, halfZ)` and `(halfX, halfZ − c)`.

| d | halfX | halfZ | c | East and west side length | North and south side length | Corner side length |
|---|---|---|---|---|---|---|
| 0 | 69.5 | 45.0 | 20.00 | 99.0 | 50.0 | 28.3 |
| 25.6 | 95.1 | 70.6 | 35.00 | 120.2 | 71.2 | 49.5 |
| 27.4 | 96.9 | 72.4 | 36.05 | 121.7 | 72.7 | 51.0 |
| 48.2 | 117.7 | 93.2 | 48.23 | 138.9 | 89.9 | 68.2 |

### 4.2 Stands

| Parameter | Lower | Upper | Status | Derivation |
|---|---|---|---|---|
| rows | 33 | 27 | Estimated | Seats ÷ average perimeter. See the check below for the upper level |
| rowDepth | 0.80 | 0.80 | Estimated | FIFA minimum depth of 0.8 for general seats (12). The real value here is unconfirmed |
| rise | 0.3625 | 0.51 | Estimated | (13.1 − 1.5) / 32, (46.66 − 33.40) / 26 |
| Angle | 24.4 | 32.5 | Estimated | atan(rise / rowDepth) |
| startOffset d | 0 | 27.4 | Estimated | Upper = end of lower at 25.6 + depth of 0.8 + gap of 1.0 |
| baseHeight | 1.5 | 20.2 | Estimated | Lower allows a view over the advertising boards; upper is the level of floor 5 |
| Seat pitch | 0.48 | 0.48 | Estimated | Between the 0.45 width per person in the structural load review (5) and the current FIFA recommendation of 0.50 (12) |
| Seat fill ratio | 0.8964 | 0.9135 | Estimated | Share left after aisles and entrances. Corrected to fit the seats by level |
| Seats in first / last row | 767 / 1,084 | 1,128 / 1,390 | Calculated | Formula below |
| eyeHeight | 1.2 | 1.2 | Estimated | Same as the existing `oval` |

Seats per row are `floor(P(d) × fill ratio / 0.48)`, `d = startOffset + (r − 1) × 0.8`, and the floor height is `baseHeight + (r − 1) × rise`. To fix the seats per row, use the averages of 926 for the lower level and 1,259 for the upper level.

**Seat count check**

| | Model | Target | Difference |
|---|---|---|---|
| Lower | 30,549 | 30,566 | −17 |
| Upper | 33,987 | 34,000 | −13 |
| Total | 64,536 | 66,704 | **−2,168 (−3.3%)** |

Most of the difference is the 2,138 other seats not assigned to either level. The fill ratio was corrected to fit the target, so this match is not evidence that the row counts are right.

**Difference from the implementation**: The table above rounds down once per whole row. The app divides each level into 34 sections and rounds down in each one, which gives 63,532 seats, 3,172 (4.8%) fewer than the target.

**Geometry check**
- Upper level: the horizontal dimensions printed on the stand frame analysis model in source 5 are 6.4 + 9.3 + 5.35 = 21.05. Paired with the 13.26 height difference between floors 5 and 6, this gives 32.2°, close to the recommended 32.5°. However, the paper does not state that this frame is the upper level.
- The depth of the upper level (first to last row) is 26 × 0.8 = 20.8.
- First-row sight line: looking from an eye height of 2.7 at the touchline 11 m away, the sight line is 1.23 high at an advertising board 5 m from the touchline. It clears a board 1 m high.
- The horizontal distance from the farthest seat to the opposite pitch corner is about 188, within FIFA's recommended maximum of 190 (13).
- Because the slope is straight, the C-value shrinks toward the back, to about 50 mm in the last lower row and about 42 mm in the last upper row (to the touchline). This is below FIFA's recommended minimum of 60 (13). In reality, the step height may increase from row to row.

### 4.3 Roof and fixtures

| Element | Value | Status | Derivation |
|---|---|---|---|
| Inner roof edge | d = 6, Y = 46 | Estimated | About the first 7 rows (about 9%) are outside the roof. Fits the 90% coverage |
| Outer roof edge | d = 68, Y = 38 | Estimated | The octagonal ring from d 6 to 68 has an area of about 40,700 m², which fits the roof area. 275 × 226 overall |
| Roof thickness | 2 | Estimated | Simplified. Both Y values above are underside heights |
| Masts | 16 | Confirmed (6, 10) | |
| Mast positions | d = 49.5, 2 on each side of the octagon at 1/4 and 3/4 of its length | Estimated | 16 ÷ 8 sides. Real positions unconfirmed |
| Mast size | Diameter 1.1, Y 33.5 to 53 | Estimated | The diameter borrows the frame column label 1100 (5). The top takes the 49.4 maximum height as measured from floor 1 and adds 3.5 |
| Scoreboards | 1 each at north and south | Confirmed (9) | Single source |
| Scoreboard center | [±118.5, 37.0, 0] | Estimated | Behind the last upper row, below the roof |
| Scoreboard size (X, Y, Z) | 0.5 × 6 × 20 | Estimated | No specification found. A placeholder |
| Upper front rail | d = 26.9, top at Y = 21.3 | Estimated | 0.5 in front of the first row, 1.1 above the floor |
| Lower front rail | d = −0.5, top at Y = 2.6 | Estimated | Same method. Whether it exists is unconfirmed |
| Wall between the levels | d = 26.6, Y 13.1 to 20.2 | Estimated | Simplifies the concourse and box floors |

### 4.4 Match lighting

Researched on 2026-12-18. The basis is the state after the extension in June 2021.

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures | 336 (268 existing + 68 LED) | Estimated | The quantities before and after the extension are confirmed (14, 15). "68 locations" is counted as 68 lights and added |
| Average illuminance | 2,590 lux | Confirmed | Up about 36% from 1,904 lux before the extension (14, 15) |
| Value used as horizontal illuminance | 2,590 lux | Estimated | The reports do not give the measuring plane. Treated as the horizontal average |
| Light height | 46 m | Estimated | The mounting height is not published. Underside height at the inner roof edge in 4.3 |
| Representative lights | Four at [±37.75, 46, ±51], equal | Estimated | Inner roof edge at d = 6, X 75.5 and Z 51. At 1/4 and 3/4 of the full X width before the corners are cut |

The 16 masts that hold up the roof are structural, and no source says they are lighting towers, so they were not used as light positions.

## 5. Things that can block the view

| Element | Assessment | Basis |
|---|---|---|
| Pillars in the stands | The roof hangs from masts and cables. No source says there are roof pillars at the front of the stands. **No source states that the view is free of pillars either** | 6 |
| Masts | In the published section they stand behind the upper level. They may interfere with part of the top row, but the exact positions are unconfirmed. The recommended model puts them behind the last row, where they do not block sight lines | 5, 6 |
| Inner guy cables | Each mast has cables joining the inner end of the roof truss and the base of the mast (confirmed). They are thin lines crossing above the upper level. Leaving them out of the model is recommended | 6 |
| Upper front rail | With the estimated dimensions, the sight line from the first upper row to the center of the pitch (21.25 at the rail) meets the top of the rail (21.3). For the near touchline, rows 1 to 3 are blocked and row 4 is almost at the limit. This result comes from an estimated rail, so it must not be shown as a real obstruction | Calculated |
| Upper level overhang | In the recommended model the upper level does not extend over the lower one, so nothing is hidden. Whether they really overlap is unconfirmed | Estimated |
| Scoreboards | Placed behind the upper level, they do not block sight lines | Estimated |

## 6. Conflicts between sources and missing items

### Conflicts

| Item | Values | Choice and reason |
|---|---|---|
| Capacity | 64,628 (4) / 66,806 (7, 8) / 66,704 (1, 2, 3) | **66,704**. The operator's current value. 64,628 is the World Cup configuration and 66,806 the value before 2014 |
| Height | 49.4 (1, 3) / 50 (8) | **49.4**. 50 appears to be rounded |
| Roof area | 40,890 (10) / 40,950 and about 41,000 (6) | Less than 0.3% apart. Either is fine |
| Skyboxes | 56 (1, 3) / 75 (8) / 100 or so (4) | **56**. The operator's value |
| Building footprint | 58,724.62 (1) / 58,551.73 (2) / 58,539.63 (3) / 60,353.04 (4) m² | Not used in the model |
| Plan shape | Elliptical (1, 3) / straight stands (4) | The outer building is taken as an ellipse and **the stands as an octagon** |
| Transparent inner part of the roof | Tempered glass (6) / polycarbonate (8, 10) | No effect on the model |

### Not found

- Row counts, angles, step heights and row depths by level
- The real first-row height, and the decimals of the pitch elevation
- Outer dimensions of the seating bowl alone, corner chamfer length, horizontal gap between the levels
- Real seat width, and seats and rows by section
- Scoreboard specification and exact positions
- Mast heights, diameters and coordinates
- Rail height and shape
- Size of the movable seating in the lower east stand (only labeled on the plan in source 4)

Namuwiki refused access (HTTP 403) and was not used. Sources 4 to 6 are scans, so only printed letters and numbers were read and no lengths were measured from the drawings. Ticket sellers' seating charts, photos of the view from seats and OpenStreetMap were not used.

## 7. Sources

All were accessed on 2026-12-18. Titles of Korean sources are translated, with the original in parentheses.

| No. | Title | Publisher | URL | Supports |
|---|---|---|---|---|
| 1 | History and status of Seoul World Cup Stadium (서울월드컵경기장 연혁 및 현황) | Seoul Facilities Corporation | https://sisul.or.kr/open_content/worldcup/introduce/history.jsp | Total seats, 304 × 279, height, floors, roof coverage, skyboxes |
| 2 | Main stadium guide (주경기장 이용안내) | Seoul Facilities Corporation | https://sisul.or.kr/open_content/worldcup/guidance/mainst.jsp | Pitch, turf, total seats |
| 3 | World Cup Stadium (in English) | Seoul Facilities Corporation | https://sisul.or.kr/global/main/en/sub/stadium.jsp | Size, height, seats, skyboxes |
| 4 | Ryu Choon-soo, "Architectural concept of Seoul World Cup Stadium", Professional Engineer, 2001.10 (류춘수, 「서울월드컵경기장의 건축개념」, 기술사) | Korean Professional Engineers Association | https://koreascience.kr/article/JAKO200152941876494.pdf | Straight stands, seating for the World Cup, architect |
| 5 | Lee Moon-gon, "Structural design of Seoul World Cup Stadium", Professional Engineer, 2001.10 (이문곤, 「서울월드컵경기장 구조설계」, 기술사) | Korean Professional Engineers Association | https://koreascience.kr/article/JAKO200152941876502.pdf | Floor levels, structural module, frame dimensions, load width per person |
| 6 | Moon Seok-yong, D. M. Campbell and Kim Hyung-young, "Design and construction of the Seoul World Cup Stadium roof", Professional Engineer, 2001.10 (문석용·D. M. Campbell·김형영, 「서울월드컵경기장 지붕구조물 설계와 시공」, 기술사) | Korean Professional Engineers Association | https://koreascience.kr/article/JAKO200152941876506.pdf | Masts, trusses, cables, roof area |
| 7 | Seoul World Cup Stadium (서울월드컵경기장) | Korean Wikipedia | https://ko.wikipedia.org/wiki/서울월드컵경기장 | Seats by level and direction, history of seat changes, opening date |
| 8 | Seoul World Cup Stadium | Wikipedia | https://en.wikipedia.org/wiki/Seoul_World_Cup_Stadium | Opening date, roof height and coverage, history of seat changes |
| 9 | A World Cup Stadium tour for children who love football (축구 좋아하는 아이라면 '월드컵경기장 투어'를) | City of Seoul media hub (내 손안에 서울) | https://mediahub.seoul.go.kr/archives/1168058 | 11 m, 17 m, north and south scoreboards |
| 10 | 2002 World Cup Main Stadium | Geiger Engineers | https://www.geigerengineers.com/project/1531442359295/2002-world-cup-main-stadium | Roof area, number of masts |
| 11 | Main stadium seating guide (주경기장 좌석안내) | Seoul Facilities Corporation | https://www.sisul.or.kr/open_content/worldcup/guidance/mainst_seat.jsp?cate1=west (also north&cate2=a, south, east&cate2=f) | Section names by direction. The seating chart images were not used |
| 12 | 5.2 Seating and Standing Areas | FIFA Football Stadiums Guidelines | https://publications.fifa.com/de/football-stadiums-guidelines/technical-guideline/stadium-guidelines/seating-and-standing-areas/ | Seat pitch of 0.5 and row depth of 0.8 (general standard) |
| 13 | Stadium Bowl | FIFA Football Stadiums Guidelines | https://publications.fifa.com/de/football-stadiums-guidelines/general-process-guidelines/design/stadium-bowl | Viewing distance, C-value (general standard) |
| 14 | Brighter and clearer… LED lighting added at Seoul World Cup Stadium (더 밝고 선명하게…서울시설공단, 서울월드컵경기장 LED조명 증설) | Edaily, 2021-06-04 | https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01964726629078440 | 268 existing lights, 68 LED locations, 1,904 → 2,590 lux |
| 15 | LED sports lighting added at Seoul World Cup Stadium (서울월드컵경기장, LED스포츠조명 증설) | Gukje News, 2021-06-05 | https://www.gukjenews.com/news/articleView.html?idxno=2238193 | Same figures as above |
