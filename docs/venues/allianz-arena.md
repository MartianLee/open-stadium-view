# Allianz Arena, Munich

## 1. Summary

A three-level football stadium whose stands start 7.5 m from the edge of the pitch. The 258 × 227 × 50 m dimensions, the 24°/30°/34° angles by level and the 21,000/24,000/25,000 seats by level are confirmed by public sources. Row counts, first-row heights and the horizontal positions of the levels were not found in public sources, so they are estimated.

The labels mean:

- **Confirmed**: the source gives the value as is.
- **Calculated**: derived only from confirmed values.
- **Estimated**: set for modeling; not a measurement.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Official name / city | Allianz Arena / Fröttmaning, Munich, Germany | Confirmed | 1 | |
| Opening / sport | 2005-05-30 / football only | Confirmed | 1, 3 | Handed over on 2005-04-30 |
| Capacity for league matches | 75,024 | Confirmed | 1, 10, 11 | Includes 13,342 standing places (9,336 south, 4,006 north) |
| Seats for league matches | 61,682 | Confirmed | 2 | Equals 75,024 − 13,342 |
| Capacity for international matches | 70,000 seats | Confirmed | 1, 4, 11 | All-seated. The operator says a UEFA pilot currently allows 75,024 in the Champions League |
| Boxes | 106 boxes, 1,371 seats | Confirmed | 1 | Source 4 says 1,374. Source 4 states that the 75,000 total includes boxes and business seats |
| Business seats | 2,152 | Confirmed | 1 | Source 4 gives 2,200 for business and press seats together |
| Playing area | 105 × 68 m | Confirmed | 1, 2, 4 | The whole turf is 111 × 72 m |
| Inner area between barriers | 120 × 83 m | Confirmed | 1, 2, 4 | |
| Pitch to spectators | At least 7.5 m | Confirmed | 1, 2, 4 | No official value separates the touchline and goal line |
| Touchline / goal line to barrier | 7.5 / 7.5 m | Calculated | 1 | (83−68)/2, (120−105)/2 |
| Pitch-side barrier height | About 1.2 m | Confirmed | 1, 4 | The German text says "Bandenhöhe Seite", so it may be the height of the advertising boards |
| Overall length × width × height | 258 × 227 × 50 m | Confirmed | 4, 5, 6, 11 | Only source 1 gives a height of 52 m |
| Outer perimeter | 840 m | Confirmed | 1, 4 | Source 7 gives about 810 m for the facade ellipse |
| Levels | 3 stand levels, 7 building levels | Confirmed | 1, 8 | Source 8 names the levels E0 to E7 |
| Facade height range | +12.40 to +43.75 m above the pitch | Confirmed | 7 | |
| Main roof trusses | 48, about 65 m long and 10 m high | Confirmed | 1, 6 | The 10 m height is from source 6. Source 8 gives a span of "up to 60 m" |
| Roof area | 38,000 m² | Confirmed | 1, 4, 6 | Covers every seat (4, 8) |
| Structural axes | 96 radial axes, 8 independent structures | Confirmed | 8 | 4 at the corners and 4 in between |

## 3. Figures by level

| Item | Lower | Middle | Upper | Status | Source |
|---|---|---|---|---|---|
| Seats (current, all-seated) | 21,000 | 24,000 | 25,000 | Confirmed | 4 |
| Seats (2004 design, 66,000 seats) | 20,000 | 24,000 | 22,000 | Confirmed | 9 |
| Angle | About 24° | About 30° | About 34° | Confirmed | 1, 4 |
| Entry level | E2 | E2 | E6 | Confirmed | 8 |
| Block numbers | 100s | 200s | 300s | Estimated | 10, 14 |
| Rows | 26 | 25 | 22 | Estimated | Section 4 |
| Row depth | 0.80 m | 0.80 m | 0.80 m | Estimated | 12 |
| Rise per row | 0.356 m | 0.462 m | 0.540 m | Estimated | 0.8 × tan(angle) |
| First-row floor height | 1.0 m | 11.8 m | 25.5 m | Estimated | Section 4 |
| Horizontal start to end from the barrier line | 0 to 20.8 m | 18.0 to 38.0 m | 37.0 to 54.6 m | Estimated | Section 4 |

Between the levels (all confirmed, sources 6 and 8):

- E2 is the main concourse. Most spectators enter at the top of the lower level.
- E3 has restaurants and shops, E4 the business club and E5 the VIP boxes on the east and west sides. Two hospitality levels sit behind the extended middle level.
- E6 is the entry level for the upper level. Boxes sit in the staggered gaps between levels.
- The first lower row is slightly higher than usual. The height is not published.

## 4. Recommended model parameters

The origin is the center of the pitch. X is the long axis between the goals (north-south), Y is up, Z is east-west, and the pitch surface is at Y = 0. The basis is the all-seated capacity of 70,000.

### 4.1 Plan shape

Do not use an ellipse. An ellipse with semi-axes of 60 × 41.5 m cuts off the pitch corners (52.5, 34). Use curves offset outward in parallel from a rounded rectangle.

| Parameter | Value | Status | Basis |
|---|---|---|---|
| Half-widths of the barrier line (d = 0) | X 60.0, Z 41.5 m | Calculated | Half of the 120 × 83 m inner area |
| Corner radius of the barrier line | 7.5 m | Estimated | Applies the minimum 7.5 m setback at the corners too. The arc centers become the pitch corners (±52.5, ±34) |
| Curve at offset d | Half-widths X 60+d, Z 41.5+d, radius 7.5+d | Estimated | Assumes a parallel offset |
| Perimeter P(d) | 346 + 2π(7.5+d) m | Calculated | Straights of 2 × 105 + 2 × 68 |
| Outer wall position | X ±129, Z ±113.5 m, corner radius 75.7 m | Calculated | Worked back from 258 × 227 m and the 840 m perimeter. 69 to 72 m as d |

The offset to the outer wall is similar on the long axis (69 m) and short axis (72 m). The derived outer radius of 75.7 m is also close to 7.5 + 69 to 72 m. A parallel offset is therefore a fitting approximation for this stadium. The real front rows curve slightly (8), but the curvature is not published, so they are kept straight.

### 4.2 Parameters by level

| Parameter | Lower L | Middle M | Upper U | Status | Basis |
|---|---|---|---|---|---|
| Rows | 26 | 25 | 22 | Estimated | Confirmed seats ÷ seats per row |
| Row depth | 0.80 | 0.80 | 0.80 | Estimated | FIFA recommended minimum of 800 mm (12) |
| Rise per row | 0.356 | 0.462 | 0.540 | Estimated | 0.8 × tan 24°/30°/34° |
| Start offset d0 | 0.0 | 18.0 | 37.0 | Estimated | Overlaps the level below by 2.8 m and 1.0 m. First-row C-value of at least 60 mm |
| End offset | 20.8 | 38.0 | 54.6 | Estimated | d0 + rows × 0.8 |
| First-row floor Y | 1.0 | 11.8 | 25.5 | Estimated | L is the "slightly raised" first row (8); M and U leave 2.1 m of headroom below |
| Last-row floor Y | 9.90 | 22.89 | 36.84 | Estimated | First row + (rows−1) × rise |
| First-row to last-row eye Y | 2.20 to 11.10 | 13.00 to 24.09 | 26.70 to 38.04 | Estimated | Floor + eye height of 1.2 |
| Sections | 32 | 44 | 48 | Estimated | 24 on the straights + 4 corners × (2/5/6) |
| Seats per long-side section (15.0 m) | 26 | 25 | 25 | Estimated | floor(15.0 × η / 0.5) |
| Seats per short-side section (13.6 m) | 24 | 23 | 23 | Estimated | floor(13.6 × η / 0.5) |
| Seats per corner section, first → last row | 11 → 39 | 14 → 24 | 20 → 27 | Estimated | floor(arc length × η / 0.5) |
| Seat fill ratio η | 0.895 | 0.865 | 0.850 | Estimated | Share left after aisles and entrances. Fitted to the seat counts |

Shared values:

| Parameter | Value | Status | Basis |
|---|---|---|---|
| Seat pitch | 0.50 m | Estimated | FIFA minimum of 500 mm (12). Real seat pans are about 0.4 × 0.4 m (13, confirmed) |
| Eye height | 1.2 m (above the tread) | Estimated | Same as the existing `oval` value in the repository |
| Eye position within the row | 0.5 m from the front edge of the tread | Estimated | Slightly behind the middle of the 0.8 m depth |
| Floor slab thickness | 0.5 m | Estimated | For calculating headroom |

### 4.3 Seat generation rules

Rows r start at 1, and d = d0 + 0.5 + (r−1) × 0.8.

- Eye Y = first-row floor + (r−1) × rise + 1.2
- Long sides: Z = ±(41.5 + d), with X from −52.5 to 52.5 divided into 7 sections of 15 m. 14 sections on both sides.
- Short sides: X = ±(60 + d), with Z from −34 to 34 divided into 5 sections of 13.6 m. 10 sections on both sides.
- Corners: center (±52.5, ±34), radius 7.5 + d, with the 90° divided into 2/5/6 by level.
- Seats in each section = floor(section length × η / 0.5). Seats are centered in the section 0.5 m apart, and the rest of the length is aisle.

### 4.4 Capacity check

| Level | Seats in first → last row | Model total | Confirmed | Difference |
|---|---|---|---|---|
| L | 692 → 916 | 20,856 | 21,000 | −144 |
| M | 860 → 1,060 | 23,940 | 24,000 | −60 |
| U | 1,060 → 1,228 | 25,072 | 25,000 | +72 |
| Total | | **69,868** | **70,000** | **−132 (−0.2%)** |

Because η was fitted to the seat counts, this match does not prove the row counts. The 1,371 box seats are assumed to be part of the level totals and have no separate shape. The 75,024 for league matches comes from converting seats to standing places, so the seat model does not reproduce it.

The app puts the eye 0.4 m from the front edge of the tread instead of 0.5 m. This makes the corners slightly shorter and gives 69,756 seats, which is 244 (0.3%) fewer than 70,000.

### 4.5 View check

| Item | L | M | U |
|---|---|---|---|
| Horizontal distance from first-row eye to touchline | 8.0 m | 26.0 m | 45.0 m |
| Horizontal distance from last-row eye to touchline | 28.0 m | 45.2 m | 61.8 m |
| C-value to the touchline, front → back | 124 → 39 mm | 60 → 36 mm | 64 → 48 mm |
| Last corner row to the opposite pitch corner | 153 m | 171 m | 190 m |

The C-value shrinks toward the back because the angle is constant within each level. No published figure for the real design C-value was found.

Take care when moving the upper level inward or up. With d0 = 34 and a first-row floor of 27.0 m, the slope of the sight line nearly equals the 34° angle and the C-value drops to about 3 mm.

### 4.6 Roof and shell

| Parameter | Value | Status | Basis |
|---|---|---|---|
| Inner roof edge | d = 5 m, opening of 130 × 93 m | Estimated | Outer wall at d 69 to 72 − truss of 65 m = 4 to 7 m |
| Outer roof edge | Outer wall line (X ±129, Z ±113.5) | Estimated | The shell continues into the facade |
| Roof underside Y | 45 m | Estimated | Simplifies the 45 m lighting height (1, confirmed) to a plane |
| Roof top Y | 50 m | Confirmed | Overall height (4, 5, 6). The reference level is assumed to be the pitch |
| Outer wall Y | 12.4 to 43.75 m | Confirmed | 7 |

### 4.7 Match lighting

Researched on 2026-12-18. The basis is the state after the LED replacement in 2017.

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures | 296 | Confirmed | 1, 16, 17. 224 before the replacement |
| Lighting height | 45 m | Confirmed | The operator writes "296 floodlights, 45 m high" (1). No reference level is given, so the pitch is assumed |
| Illuminance | 2,500 lux | Confirmed | Operator FAQ (16). Toward the main camera, not horizontal illuminance |
| Value used as horizontal illuminance | 2,500 lux | Estimated | Horizontal illuminance is not published, so the value above is used as is |
| Representative lights | Four at [±32.5, 45, ±46.5], equal | Estimated | Plan positions are not published. At 1/4 and 3/4 of the long sides of the inner roof edge, X 65 and Z 46.5 |

## 5. Things that can block the view

| Element | Model value | Status | Description |
|---|---|---|---|
| Pillars in the stands | None | Estimated | The cantilevered roof is fixed to the concrete frame behind the stands (8, confirmed). No source states directly that the view is free of pillars |
| Pitch-side barrier | d = 0, top at Y 1.2 m | Confirmed (height) / Estimated (position) | The line from a first-row eye to the touchline passes the barrier at Y 2.06 m, so it is not blocked |
| Front rail of the middle level | d = 18.0, 0.85 m above the floor | Estimated | The highest rail that does not hide the touchline is 0.95 m |
| Front rail of the upper level | d = 37.0, 0.85 m above the floor | Estimated | The limit is 0.90 m. A higher rail hides the touchline from the first row |
| Two video boards | 21.6 × 9.2 m (Z × Y) | Confirmed | Behind the middle of each goal, tilted 10° forward (1) |
| Video board position | X ±64, center Y 42.5, Z 0 | Estimated | The 42.5 m height is confirmed (1, 3). Whether it is the center or bottom is unclear, and X is matched to the inner roof edge |
| Screens on the back of the video boards | 9.2 × 4.0 m | Confirmed | For spectators behind (1) |
| Middle and upper floor slabs | 0.5 m thick from the front edge of the level | Estimated | Only reduce the upward view from the back rows of the level below |

The video boards do not block the view of the pitch. In the recommended model, the line from the last row behind one goal to the opposite goal reaches at most about Y 27 m at X = 64. The bottom of the board is at 37.9 m if 42.5 m is its center, and at 33.3 m even if it is its top.

The dimensions of the nets behind the goals, safe-standing rails, flags and camera platforms were not found. Middle and upper rail heights decide the verdict, so the app should say that they are estimates.

## 6. Conflicts and missing items

### Conflicts between sources

| Item | Values | Choice | Reason |
|---|---|---|---|
| Overall height | 50 m (4, 5, 6, 11) / 52 m (1) | 50 m | Most sources agree, including the architect and the club |
| Names of length and width | 258 × 227 (1, 4, 11) / length 227, width 258 (5) | Long axis 258 m | The same figures with the names swapped. Matched to the pitch's long axis |
| Outer perimeter | 840 m (1, 4) / about 810 m (7) | 840 m | Source 7 gives the value for the facade ellipse |
| Plan | Ellipse radii of 130 and 115 m (7) / 840 m perimeter | Rounded rectangle | An ellipse with semi-axes of 129 × 113.5 m has a perimeter of about 763 m, which does not match 840 m |
| Lower seats | 21,000 (4) / 20,000 (9, 11) / 25,000 (10) | 21,000 | The club's current value, and the three levels add up to 70,000 |
| Upper seats | 25,000 (4) / 22,000 (9, 10, 11) | 25,000 | Value after the upper level was extended in 2012 |
| Capacity for international matches | 70,000 (1, 4) / 69,344 (10) | 70,000 | The operator's current value |
| Video board area | 198.72 m² (1) / 100 m² (4) | 198.72 m² | Source 4 has the same value as the 2005 installation (3), so it appears to predate the replacement |
| Roof overhang | 65 m (1, 6) / up to 60 m (8) | 65 m | 65 m is read as the whole truss length and 60 m as the span |
| Building footprint | 37,600 m² (1, 5) | Not used | Smaller than the outline area of about 53,600 m² for 258 × 227 m. The basis is unclear |

The search turned up a value of "76 trusses, 68 m", but the original turned out to be an article about the Olympiastadion in Berlin. It was not used.

### Not found

- Row counts, row depths, rises and design C-values by level
- First-row floor height of the lower level, and the first-row heights and horizontal positions of the middle and upper levels
- Seat pitch between centers, and the total number of blocks by level
- Rail heights of the middle and upper levels, and the position and height of the inner roof edge

Only some block names are confirmed. Away seats are in upper blocks 340 to 347, and middle block 242 may be added (14). In the south, blocks 112 and 113 are standing areas for league matches (10). If the numbers are continuous, the middle level has at least 42 blocks and the upper level at least 47, which fits the recommended 44 and 48 sections.

There is one indirect clue about the row count. In 2012, about 2,000 seats were added, mainly in the last rows of the upper level (15), and source 10 describes them as two rows. That is about 1,000 seats per row, close to the model's 1,060 to 1,228 seats in the upper level.

Search results showed spectator-view and seating-chart sites that list row counts, but under the working rules they were not opened or used. No dimensions were taken from the section in source 8 or the drawings in source 6 either.

## 7. Sources

All were accessed on 2026-12-18.

1. *General Information* and *Nuts and Bolts* on the same page, Allianz Arena München Stadion GmbH. https://allianz-arena.com/en/arena/facts/general-information — capacity, playing area, setbacks, angles, overall dimensions, roof trusses, video boards
2. *FAQ*, Allianz Arena. https://allianz-arena.com/en/faq — 61,682 seats, inner area of 120 × 83 m, front row at 7.5 m
3. *The History of the Allianz Arena*, Allianz Arena. https://allianz-arena.com/en/arena/facts/history/the-history-of-the-allianz-arena — opening date, 100 m² video boards and 42.5 m height in 2005
4. *Zahlen & Fakten zur Allianz Arena*, FC Bayern München. https://fcbayern.com/de/allianz-arena/fakten — seats by level, angles, overall dimensions
5. *205 Allianz Arena*, Herzog & de Meuron (architects). https://www.herzogdemeuron.com/projects/205-allianz-arena/ — 227 × 258 × 50 m, building footprint
6. *Leuchtendes Luftschiff: Allianz Arena, München*, steeldoc 04/05, pp. 18–21. https://beeldbank-nl.bouwenmetstaal.nl/pdf_serve/?id=CH2224 — 48 main trusses, 65 × 10 m, overall dimensions, box positions
7. *Kundenprojekt 000100*, Dlubal Software. https://www.dlubal.com/de/downloads-und-infos/referenzen/kundenprojekte/000100 — facade height, ellipse radii, perimeter
8. Burrows et al., *The Allianz Arena: A new football stadium for Munich, Germany*, The Arup Journal 1/2006, pp. 24–31. https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2006-issue-1.pdf — stand design, levels, structural axes, cantilevered roof
9. Christiane Gabler, *Hermetischer Raum*, Bauwelt 22/2004, pp. 26–29. https://www.bauwelt.de/dl/756373/10811959_a0ac17a3b1.pdf — 20,000/24,000/22,000 seats by level in 2004
10. *Allianz Arena*, German Wikipedia. https://de.wikipedia.org/wiki/Allianz_Arena — for cross-checking. Capacity history, standing blocks, 2012 upper extension
11. *Allianz Arena*, muenchen.de (City of Munich portal), https://www.muenchen.de/en/sights/attractions/allianz-arena-stadium-munich-frottmaning — capacity and 258 × 227 × 50 m. The 20,000/24,000/22,000 seats by level are from English Wikipedia, https://en.wikipedia.org/wiki/Allianz_Arena
12. *Seating and Standing Areas*, FIFA Football Stadiums Guidelines. https://publications.fifa.com/de/football-stadiums-guidelines/technical-guideline/stadium-guidelines/seating-and-standing-areas/ — minimum seat pitch of 500 mm and row depth of 800 mm. General guidance, not measurements of this stadium
13. *20 Jahre Allianz Arena*, Allianz SE, 2025-07-16. https://www.allianz.com/de/mediencenter/news/artikel/250716-20-jahre-allianz-arena-hommage-an-ein-fussball-wahrzeichen.html — seat pans of about 40 × 40 cm, maximum angle of 34°
14. *Arena maps & seating plans*, Allianz Arena. https://allianz-arena.com/en/arena/site-seatmaps — only the away block numbers in the text were used. The seating charts were not opened
15. *Allianz Arena capacity increased to 71,000*, FC Bayern München, 2012-08-28. https://fcbayern.com/en/news/2012/08/allianz-arena-capacity-increased-to-71000 — about 2,000 more seats in the upper level
16. *FAQ: Floodlights*, Allianz Arena. https://allianz-arena.com/en/faq — 296 lights (224 before), 2,500 lux (1,400 lux before), toward the main camera. Viewed on 2026-12-18
17. *Presseinformation Allianz Arena*, Philips Lighting, 2017-12-13. https://www.signify.com/b-dam/b2b-li/de_DE/company/newsroom/news/2017/20171213-alianz-arena-muenchen/Presseinformation_Philips_Lighting_Allianz_Arena_CH.pdf — 296 LED floodlights installed in summer 2017, UEFA Elite A level

## Photo comparison

Compared by eye on 2026-12-22 with a model view from a similar place. The photos were only used as a check. No value in the model comes from them, and they are not stored in this repository.

Photos: [1](https://commons.wikimedia.org/wiki/File:Allianz_Arena_(Ank_Kumar,_Infosys_Limited)_05.jpg), [2](https://commons.wikimedia.org/wiki/File:Allianz_Arena_(Bayern_Munich).jpg) on Wikimedia Commons.

| Part | Photo | Model | Match |
|---|---|---|---|
| Levels | Three, each a full ring | Same | Yes |
| Corners | Rounded and filled with seats on every level | Same | Yes |
| Gaps between levels | Narrow bands, with the upper levels overhanging | Same | Yes |
| Video board | Hangs under the roof near a goal end | In a similar place | Yes |
| Roof | Covers the stands and hides most of the sky | Left out, so the board seems to float | No |
