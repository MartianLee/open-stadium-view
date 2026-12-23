# Chase Center basketball layout research

## 1. Summary

A purpose-built basketball arena in San Francisco with 18,064 seats. The court, building height and scoreboard panel sizes are confirmed by public sources. No public figures were found for row counts, angles, step heights or seat widths, so most of the stand profile in this document is estimated.

Labels

- **Confirmed**: a value given in a source that was opened directly (including unit conversion)
- **Calculated**: a value obtained arithmetically from confirmed values
- **Estimated**: a value set because no public figure exists. Do not cite it as a measurement.

Coordinates: the origin is the floor at center court, X runs between the hoops, Y is up and Z points toward the sideline. Units are meters and degrees.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Official name / city | Chase Center / San Francisco | Confirmed | 5 | Mission Bay Blocks 29 to 32 |
| Opening | 2019-09-06 | Confirmed | 5 | First NBA regular-season game on 2019-10-24 |
| Design | MANICA Architecture (design), Gensler (interiors) | Confirmed | 5, 6 | Kendall/Heaton as architect of record appears only in 5 |
| Structure | Magnusson Klemencic Associates | Confirmed | 5, 7 | |
| Basketball capacity | 18,064 seats | Confirmed | 1, 2, 10 | Maximum capacity. No source says separately whether suites and courtside seats are included |
| Concert capacity | About 18,500 (planned) / 19,500 | Confirmed | 1 / 5 | For reference. See section 6 |
| Court length | 28.651 | Confirmed | 5b | 94 ft. The length label could not be read on the official drawing |
| Court width | 15.240 | Confirmed | 3, 5b | 50 ft |
| Rim height (top) | 3.048 | Confirmed | 3 | 10 ft |
| Inner rim diameter | 0.457 | Confirmed | 3 | 18 in |
| Rim center to baseline | 1.600 | Confirmed | 3 | 5 ft 3 in (official drawing) |
| Rim center coordinates | [±12.725, 3.048, 0] | Calculated | 3, 5b | 47 ft - 5 ft 3 in = 41.75 ft |
| Backboard size | 1.829 × 1.067 | Confirmed | 3 | 6 ft × 3.5 ft |
| Backboard face to baseline | 1.219 | Confirmed | 3 | 4 ft (official drawing) |
| Backboard face X | ±13.106 | Calculated | 3, 5b | Check: 4 ft + 6 in + 9 in = 5 ft 3 in |
| Minimum apron width, end line | 2.438 | Confirmed | 3 | At least 8 ft |
| Minimum apron width, sideline | 1.524 | Confirmed | 3 | At least 5 ft. Not the real distance to the seats |
| Clear width beside the basket support | 1.219 | Confirmed | 14 | 4 ft. Widened from 3 ft in 2014 |
| Building plan | Roughly circular | Confirmed | 1, 4 | |
| Building height (top of roof) | 41.15 | Confirmed | 1, 2, 4, 8 | 135 ft. Measured from San Francisco City Datum (SFD), not the court floor |
| Building footprint | About 17,200 m² | Confirmed | 4 | 4.25 acres |
| Equivalent circle diameter | About 148 | Calculated | 4 | 2√(17,199/π). Based on the outer wall, not the diameter of the stands |
| Longest span of the main roof trusses | 109.1 | Confirmed | 7 | 358 ft. Source 8 gives 350 ft (106.7) |
| Roof truss height | 12.8 | Confirmed | 7 | 42 ft. Source 8 gives 40 ft (12.2) |
| Opening in the middle of the roof | 27.4 × 18.3 | Confirmed | 7 | 90 × 60 ft. For storing the scoreboard |
| Catwalk height (above the floor) | About 30 | Estimated | 11 | Converts the column's "about 10 stories" at 3.05 per story |
| Highest seat | About 27 | Estimated | 11 | "About 10 ft below the catwalk" in the same column |
| Maximum width of the center scoreboard | 25.22 | Confirmed | 9 | 82 ft 9 in. Source 6 gives 82 ft |
| LED area of the center scoreboard | 901 m² | Confirmed | 9, 12 | 9,699 ft² |
| Weight of the center scoreboard | About 74.8 t | Confirmed | 15 | 165,000 lb |
| Club suites | 44 rooms | Confirmed | 10, 13 | 16 tickets per room (13) |
| Courtside lounges | 32 rooms | Confirmed | 10, 13 | 12 to 16 seats per room, located in the lower bowl |
| Theater boxes | 60 rooms × 4 seats | Confirmed | 10 | Source 13 describes 30 on each side of the court |

## 3. Information by level

This is what public sources confirm. Section 4 fills the gaps with estimates.

| Level | Official section numbers | Seats | Status | Source | Notes |
|---|---|---|---|---|---|
| Courtside | VIP AA, VIP BB | Not found | Confirmed (numbers) | 16 | Seats with JP Morgan Club access |
| Front of the lower level | 2 to 23 | Not found | Confirmed (numbers) | 16 | Chase Club access, directly connected to the event floor |
| Lower 100s | 101 to 106, 113 to 118, 126 to 129 | Not found | Confirmed (numbers) | 16 | The other numbers were not found on the official page |
| Club suites | - | 704 | Calculated | 10, 13 | 44 × 16 tickets. Counting only balcony seats gives 44 × 12 = 528 |
| Theater boxes | - | 240 | Calculated | 10 | 60 × 4. NBA.com describes them as the top level |
| Upper 200s | 201, 210, 217 and 225 exist | About 5,000 | Confirmed | 6, 17 | The seat count is a rough figure from a magazine article |

| Item | Value | Status | Basis |
|---|---|---|---|
| Lower level + courtside total | About 12,120 seats | Calculated | 18,064 - 5,000 - 704 - 240 |
| Sections in one ring of 100s | 24 | Estimated | The club sections on the two sidelines are 101 to 106 and 113 to 118. If they face each other, a difference of 12 is half a turn. |
| Row counts, angles, step heights and depths | Not found | - | The Architect article only says "relatively steep" (6) |
| First-row height and horizontal start and end by level | Not found | - | |
| Seat width and pitch | Not found | - | Only a statement that many seats are wider than at Oracle Arena (11) |

Symmetry: the arena is not fully symmetric. The Modelo Cantina in the upper level juts out above the north baseline (6). According to this description, the X axis runs north-south.

## 4. Recommended model parameters

### 4.1 Plan rules

Do not use an ellipse. An ellipse fitted to the first row (radii 17.2 and 9.6) passes inside the court corners, because (14.33/17.2)² + (7.62/9.6)² = 1.32 is greater than 1. Instead, offset a rectangle with rounded corners outward in parallel.

| Symbol | Value | Status | Derivation |
|---|---|---|---|
| A (X half-width of the baseline curve) | 17.2 | Estimated | 14.326 + apron 2.438 + margin 0.44 |
| B (Z half-width of the baseline curve) | 9.6 | Estimated | 7.620 + apron 1.524 + margin 0.46 |
| R (reference corner radius) | 2.0 | Estimated | A small value that does not cut into the court corners |
| eyeHeight | 1.2 | Estimated | Same as the existing `oval` setting |

- The half-widths of a row at offset d are A+d and B+d, and the corner radius is R+d.
- The perimeter is P(d) = 4(A-R) + 4(B-R) + 2π(R+d) = 91.2 + 2π(2+d).
- For row r (from 1): d = d0 + (r-1)·tread, floor height = h0 + (r-1)·rise, eye height = floor height + 1.2
- Sections divide the perimeter into equal lengths. Seats per section = floor((P(d)/section count - aisle) × openness / seat pitch)
- Openness accounts for space lost to entrances, benches, the scorer's table and lounges.

### 4.2 Values by level

All values below are **estimated**, except the 44 suites and 60 boxes (confirmed) and their seat totals (calculated).

| Symbol | Level | Sections | Rows | d0 | tread | h0 | rise | Angle | Seat pitch | Aisle | Openness |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F | Courtside | 4 | 3 | 0.0 | 0.90 | 0.00 | 0.20 | 12.5 | 0.56 | 1.2 | 0.60 |
| L1 | Front of the lower level (2 to 23) | 22 | 13 | 3.0 | 0.86 | 0.80 | 0.36 | 22.7 | 0.51 | 1.2 | 0.95 |
| L2 | Lower 100s | 24 | 22 | 14.4 | 0.84 | 5.54 | 0.42 | 26.6 | 0.51 | 1.2 | 0.96 |
| S | Club suites | 44 | 2 | 30.0 | 0.95 | 16.80 | 0.45 | 25.3 | 0.60 | - | 8 seats per row per room |
| B | Theater boxes | 60 | 1 | 32.0 | 1.00 | 18.20 | 0 | 0 | 0.60 | - | 4 seats per room |
| U | Upper 200s | 25 | 11 | 33.0 | 0.84 | 19.50 | 0.58 | 34.6 | 0.51 | 1.2 | 0.78 |

The app names the sections Courtside, Front (L1), Lower (L2), Suite, Box and Upper, each followed by a serial number. These are not the official section names.

| Symbol | Z start to end | X start to end | Floor height start to end | Seats in first / last row | Total seats |
|---|---|---|---|---|---|
| F | 9.60 to 11.40 | 17.20 to 19.00 | 0.00 to 0.40 | 104 / 116 | 332 |
| L1 | 12.60 to 22.92 | 20.20 to 30.52 | 0.80 to 5.12 | 176 / 286 | 2,970 |
| L2 | 24.00 to 41.64 | 31.60 to 49.24 | 5.54 to 14.36 | 288 / 504 | 8,880 |
| S | 39.60 to 40.55 | 47.20 to 48.15 | 16.80 to 17.25 | 352 / 352 | 704 |
| B | 41.60 | 49.20 | 18.20 | 240 | 240 |
| U | 42.60 to 51.00 | 50.20 to 58.60 | 19.50 to 25.30 | 425 / 500 | 5,050 |
| **Total** | | | | | **18,176** |

**Seat count check: 18,176 - 18,064 = +112 seats (+0.62%).** The row counts and openness were adjusted to fit the total capacity and the roughly 5,000 upper seats, so a matching total does not mean that the row counts or angles match the real arena.

Instead of subtracting a 1.2 m aisle from every row, the app applies one fill ratio per level, set from the average section length, to every row. This gives 18,153 seats, 89 (0.5%) more than 18,064.

Derivation, one line each

- **Section counts**: L1 counts every official number from 2 to 23, L2 is the half-turn estimate from section 3, and U assumes that 201 to 225 are continuous.
- **Row counts**: what is needed to fill about 12,120 lower seats and about 5,000 upper seats along the perimeter P(d).
- **Angles**: set by calculating how far the sight line passes above the eyes of the person in front (the C-value, to the near sideline). L1 is 5 to 12 mm, L2 36 to 71 mm and U 67 to 81 mm. F is negative, so the person in front may block the view.
- **Upper level height**: set so that the last-row eye height of 26.5 is close to the roughly 27 converted from the column.
- **Suites**: following a report that they project above the lower level (18), they overlap the last 3 rows of L2. With a floor slab 0.2 thick at its thinnest, the underside is at 16.6, above the 16.36 head height in the last L2 row.
- **Seat pitch and aisles**: set because no public figures exist.

### 4.3 Court, ceiling and layout

| Item | Value | Status | Derivation |
|---|---|---|---|
| View targets | [0, 0, 0], [±12.725, 3.048, 0] | Calculated | Center court and both rim centers |
| Backboard center | [±13.13, 3.43, 0] | Estimated | Assumes a bottom height of 2.90. The X of the face is confirmed |
| Backboard size [X, Y, Z] | [0.05, 1.067, 1.829] | Estimated | Only the thickness is estimated; width and height are confirmed |
| Truss underside (above the court) | 33 | Estimated | Slightly above the catwalk at about 30 |
| Roof top (above the court) | 46 | Estimated | 33 + truss of 12.8 |
| Outer wall radius | 74 | Calculated | Half of the equivalent circle diameter of 148 |
| Center of sections 101 to 106 | +Z sideline | Estimated | The real east-west direction was not confirmed |
| Center of sections 113 to 118 | -Z sideline | Estimated | Opposite the sections above |

The stands end at X 58.6 and Z 51.0, inside the outer wall radius of 74. However, the X width of 117.2 is larger than the longest truss span of 109.1. The truss direction and support positions are unknown, so this difference could not be resolved.

### 4.4 Match lighting

Researched on 2026-12-18. The operator's technical guide confirms the lighting method and the height of the ceiling grid. No source says that the lights hang at that height. The illuminance and fixture count for this arena were not found.

| Item | Value | Status | Basis |
|---|---|---|---|
| Lighting method | Musco LED sports lighting in two zones, court and seating | Confirmed | 21, p. 12 |
| Ceiling grid height | 29.4 m | Confirmed | 96 ft 6 in from the floor to the rigging grid (21, p. 10) |
| Ceiling grid size | 84.4 × 54.9 m | Confirmed | 277 × 180 ft (21, p. 10). Placing the long side along X is estimated |
| Light height | 29.4 m | Estimated | Assumes the lights hang at the grid height |
| Horizontal illuminance on the court | 2,150 lux | Estimated | Converts 200 foot-candles at the University of Tennessee arena, guaranteed to meet NBA standards (22). Within the 1,500 to 3,000 lux of FIBA Level 1 (20) |
| Seating zone illuminance | 1,200 lux | Estimated | No public source. Assumed to be about 56% of the court so that the seating does not look dark |
| Fixtures | Unknown | | No public source |
| Representative lights | Four at [±15, 29.4, ±15], equal | Estimated | Arranged around the court outside the scoreboard ring (X ±12.6, Z ±8.0) |
| Ceiling lamps shown in the app | Four rows | Estimated | A display that shows the venue is indoors. Not the real arrangement |

Because the arena is indoors, the lighting is treated as the same at any time and in any weather. Some NBA arenas darken the seating during games (23). No source was found for how bright the seating at Chase Center is during games, so the app shows both zones fully lit.

## 5. Things that can block the view

### Center scoreboard

Confirmed panel sizes (source 19, width × height)

| Panel | Count | Original | m |
|---|---|---|---|
| Side | 2 | 57 ft 4.5 in × 34 ft 9 in | 17.49 × 10.59 |
| End | 2 | 27 ft 4.5 in × 34 ft 9 in | 8.34 × 10.59 |
| Corner | 4 | 9 ft 3 in to 3 ft 8 in × 34 ft 7.5 in | 2.82 to 1.12 × 10.55 |
| Upper ring | 1 | 236 ft 8 in × 8 ft 6.25 in | 72.14 × 2.60 |

The model uses two axis-aligned boxes.

| ID | Center | Size [X, Y, Z] | Status | Derivation |
|---|---|---|---|---|
| SB-body | [0, 17.97, 0] | [20.3, 11.93, 11.1] | Estimated | Adds the 45° projection of the corner panels to the side and end widths. The height is the overall 14.53 minus the 2.60 ring |
| SB-halo | [0, 25.23, 0] | [25.22, 2.60, 16.05] | Estimated | The 25.22 width and the ring height are confirmed; the 16.05 depth follows the reading in section 6 |

The bottom height of 12.0 is **estimated**. No public source gives the height at which it hangs during games. In the model above, each row was divided into 240 points around its perimeter and the sight lines to the three targets were checked.

| Scoreboard bottom height | Blocked levels |
|---|---|
| 8 | Part of S, B and U |
| 9 | Part of B and U |
| 10 | Part of U |
| 11, 12 | None |

12.0 is therefore recommended. The top is then at 26.53, below the catwalk at about 30. This result applies only to the estimated profile.

### Player size on the scoreboard

A player figure is shown on the side and end panels to compare how large it looks from a seat. The panel sizes are confirmed, while centering them on the box sides and the scoreboard's height and depth are estimated. No public source was found for how much of the screen players fill in real games, so it is set as an **assumption**.

| Framing | Assumption | Height on the screen (calculated) |
|---|---|---|
| Full body | A height of 1.8 fills 80% of the screen height | 10.59 × 0.8 = 8.47 |
| Close-up | An upper body of 1.0 fills 90% of the screen height | 10.59 × 0.9 = 9.53 |

All the angles below are **calculated** from the estimated profile. The values in parentheses are the angles of the same part of a player standing at center court.

| Seat (all seat 1) | Reference face | Full body | Ratio | Close-up | Ratio |
|---|---|---|---|---|---|
| Section Courtside1, Row 1 | Side | 10.8° (9.2°) | 1.2 | 13.0° (5.1°) | 2.6 |
| Section Lower1, Row 11 | Side | 16.8° (2.9°) | 5.8 | 19.1° (1.6°) | 11.8 |
| Section Lower7, Row 11 | End | 15.3° (2.4°) | 6.3 | 17.4° (1.4°) | 12.8 |
| Section Upper1, Row 11 | Side | 10.3° (1.6°) | 6.4 | 11.5° (0.9°) | 12.8 |

- The first row looks up at the scoreboard steeply, so the player looks small even though it is close.
- In wide shots of the whole game, players are smaller than the values above.
- The real scoreboard has separate inner screens tilted toward the courtside seats (confirmed, 19). Their position and angle are unknown, so they are not in the model. Courtside spectators can see these screens, so the first-row values above apply only to the outer panels.
- No players are shown on the corner panels or the upper ring.

### Other elements

| Element | Description | Status | Source |
|---|---|---|---|
| Catwalk and scoreboard | From some upper seats, certain screens are partly hidden. The source does not say that the court is hidden. | Confirmed | 9 |
| Auxiliary scoreboards (gantry boards) | 4 above the sidelines and baselines. Left out of the model because their size and height were not found. | Confirmed (existence) | 9 |
| Pillars | No authoritative source says the view is free of pillars. They are not in the model. | Estimated | - |
| Rails | No height data, so they are not in the model. A rail 0.6 in front of the first U row with a height of 0.66 was only calculated, see below. | Estimated | - |
| Basket supports | No size data, so they are not in the model. Only the rim and the backboard are drawn. | Estimated | - |

The sight line from the first U row to the near sideline would pass such a rail 0.84 above the floor. A rail height of 0.66 or 0.81 would not block it, and 0.91 or more would.

## 6. Conflicts between sources and missing items

| Item | Conflicting values | Recommended | Reason |
|---|---|---|---|
| Basketball capacity | 18,064 / 18,500 (7b, 8) / 16,000 (9) | 18,064 | The environmental documents and NBA.com agree. The others are reports from during construction or single figures |
| Concert capacity | About 18,500 (1) / 19,500 (5) | Not used in the model | Looks like a difference between planned and operating values, but this was not confirmed |
| Scoreboard size | 82 ft 9 in wide × 52 ft 8 in high (9) / 82 × 59 ft (6) | Plan of 82 ft 9 in × 52 ft 8 in, height of 47 ft 8 in | See below |
| Truss span | 358 ft (7) / 350 ft (8) | 358 ft | Article by the civil engineering society after completion |
| Truss height | 42 ft (7) / 40 ft (8) | 42 ft | Same as above |
| Total floor area | 750,000 (1) / 775,000 (2) / about 1 million (7b) ft² | Not used in the model | They cover different areas |
| Suite position | A ring projecting above the lower level (18) / "suites on every level" (10) | Between the lower and upper levels | Source 10 describes lounges and boxes together |

**Reading the scoreboard height.** In a search excerpt, "A System for Champions" in Sound & Communications gave 82'9" × 52'8" × 47'8" (width × length × height). The article itself would not open, so this was not confirmed directly. In that order, 52 ft 8 in is the depth, not the height. The confirmed panel heights add up to 43 ft 3.25 in, which also fits within 47 ft 8 in. This alone is not conclusive, so the 16.05 depth and 14.53 height are treated as estimates.

Not found

- Row counts, angles, step heights and depths, and seat width and pitch by level
- An official total for lower seats, and seats by section
- The real distance from the first row to the sideline and baseline
- The height of the court floor above sea level or SFD. The height from the court to the roof therefore cannot be settled either.
- The scoreboard's bottom height during games, and rail heights
- Official descriptions of sections 107 to 112 and 119 to 125. Where sections 126 to 129 lie outside the ring of 24 sections was not confirmed either, so they are left out of the model.

Limits of the research

- Volume 1 of the draft environmental impact report (DSEIR) was too large to open. Searches show that its contents include floor plans by level, so it is the first source to check when filling in values.
- The NBA 2026-27 rulebook PDF did not respond, so the official Rule 1 web page and its court drawing were used.
- Search results showed row counts from ticket sellers and seat-view photo sites, but they were not used.

## 7. Sources

All were accessed on 2026-12-18.

| No. | Title | Publisher | URL | Supports |
|---|---|---|---|---|
| 1 | Event Center and Mixed-Use Development at Mission Bay Blocks 29-32, NOP/Initial Study | San Francisco OCII and Planning Department | https://archives.sfplanning.org/documents/9329-GSW%20Mission%20Bay%20Draft%20NOP-Initial%20Study.pdf | 18,064 seats, 135 ft and its reference level, circular plan, 18,500 for concerts |
| 2 | CEQA Findings, Event Center and Mixed-Use Development | SFMTA | https://www.sfmta.com/media/4795/download | 18,064 seats, 135 ft, 775,000 gsf |
| 3 | Rule No. 1: Court Dimensions - Equipment (with court drawing) | NBA | https://official.nba.com/rule-no-1-court-dimensions-equipment/ | Court width, rim, backboard, apron |
| 4 | Chase Center guide: architecture | San Francisco Chronicle | https://projects.sfchronicle.com/guides/chase-center/architecture/ | Circular shape, 135 ft, 4.25 acres |
| 5 | Chase Center | Wikipedia | https://en.wikipedia.org/wiki/Chase_Center | Opening date, design and structural firms, 19,500 for concerts |
| 5b | Basketball court | Wikipedia | https://en.wikipedia.org/wiki/Basketball_court | NBA court of 94 × 50 ft |
| 6 | Luxury (and Layups) at the Chase Center | Architect Magazine | https://www.architectmagazine.com/Design/luxury-and-layups-at-the-chase-center_o/ | Architects, about 5,000 upper seats, steep sight lines, Modelo Cantina position, 82 × 59 ft |
| 7 | Chase Center arena in San Francisco excels above and below ground | ASCE Civil Engineering | https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/issues/magazine-issue/article/2020/12/chase-center-arena-in-san-francisco-excels-above-and-below-ground | Truss span and height, roof opening |
| 7b | Chase Center halftime | Mortenson | https://www.mortenson.com/news-insights/chase-center-halftime | Structural firm, capacity of 18,500 during construction |
| 8 | Warriors Basketball Arena Stays in Lead at Halftime | ENR | https://enr.com/articles/44887-warriors-basketball-arena-stays-in-lead-at-halftime | 135 ft, 350 ft span, 40 ft trusses |
| 9 | Golden State Warriors Offer First Look at Chase Center | Sports Video Group | https://www.sportsvideo.org/2019/08/27/golden-state-warriors-offer-first-look-at-chase-center-new-home-of-the-nbas-largest-centerhung-videoboard/ | Scoreboard size and area, hidden screens from the upper level, auxiliary scoreboards |
| 10 | Golden State Warriors' new Chase Center | NBA.com | https://www.nba.com/news/golden-state-warriors-new-chase-center-features-photos-tour | 18,064 seats, 32 lounges, 44 suites, 60 boxes |
| 11 | Chase Center: Seven things you didn't know | San Francisco Chronicle (column) | https://www.sfchronicle.com/sports/ostler/article/Chase-Center-Seven-things-you-didn-t-know-13509807.php | Rough heights of the catwalk and the highest seats, seat width comparison. A humor column, so not precise |
| 12 | Samsung partnership scoreboard | Golden State Warriors | https://www.nba.com/warriors/news/samsung-partnership-scoreboard-20191005 | LED area of 9,699 ft² |
| 13 | Chase Center guide: tickets (explains seat types) | San Francisco Chronicle | https://projects.sfchronicle.com/guides/chase-center/tickets | 16 tickets per suite, 12 to 16 seats per lounge, box layout |
| 14 | NBA: More space behind baskets | ABC7 | https://abc7news.com/post/nba-more-space-behind-baskets/281837/ | 4 ft beside the basket support |
| 15 | Samsung Chase Center | rAVe Pubs | https://www.ravepubs.com/samsung-chase-center | Scoreboard weight |
| 16 | Golden State Warriors Premium Seating | Chase Center | https://chasecenter.com/premium-experiences/premium-seating/warriors/ | Sections 2 to 23, 101 to 106, 113 to 118 and 126 to 129 |
| 17 | Chase Center Accessible Services | Chase Center | https://chasecenter.com/plan-your-visit/accessible-services | Sections 201, 210, 217 and 225 |
| 18 | A Tour of the Chase Center | NBC Bay Area | https://nbcbayarea.com/news/sports/the-new-warriors-ground-a-tour-of-the-chase-center-in-san-francisco/1986136 | 12 suite balcony seats projecting above the lower level, a design that rules out a hockey layout |
| 19 | NBA's Warriors Light Up LED-laden New Home Court | Sixteen:Nine / invidis | https://invidis.com/sixteen-nine/2019/10/21/nbas-warriors-light-up-led-laden-new-home-court-building-in-san-francisco/ | Size of each scoreboard panel |
| 20 | Official Basketball Rules 2026 – Basketball Equipment, 12.2 Table 5 | FIBA, 2026-07 | https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-equipment-v1-0.pdf | Average horizontal court illuminance of 1,500 to 3,000 lux (general standard) |
| 21 | Chase Center Tech Pack (revised 2023-07) | Chase Center / Venue Coalition | https://venuecoalition.com/wp-content/uploads/2024/08/Chase-Center-Tech-Pack-2024.pdf | Two-zone LED lighting, height and size of the rigging grid |
| 22 | University of Tennessee Arena Gets LED Upgrade | LEDinside | https://ledinside.com/node/view/19712 | 200 foot-candles on the court, guaranteed to meet NCAA, NBA and NHL standards. A value from another arena |
| 23 | Lakers "Lights Out" article | 18stripes | https://18stripes.com/?p=15127 | An example of darkening the seating since the 2006-07 season. A blog |
