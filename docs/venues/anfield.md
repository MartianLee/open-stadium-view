# Anfield, Liverpool

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Liverpool FC, with four separate stands of very different heights. The total number of seats and the pitch size are confirmed. The seats in each stand come from a fan site and are partly approximate. The depth of each stand was measured on a map.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 61,276 | Confirmed | 1 | After the Anfield Road Stand was extended in 2024 |
| Pitch | 101 × 68 | Confirmed | 1 | 101.7 × 68.7 on the map (2) |
| Levels | Kop one, Sir Kenny Dalglish and Anfield Road two, Main Stand three | Confirmed | 1 | |
| Main Stand | 20,676 seats: about 9,300, 3,100 and 7,900 | Estimated | 3 | |
| Sir Kenny Dalglish Stand | 11,762 seats: 6,814 lower, 4,600 upper, 348 in boxes | Estimated | 3 | |
| Kop | 12,850 seats | Estimated | 3 | Source 1 gives 12,390 for 1994 |
| Anfield Road Stand | 15,697 seats: about 7,000 and 9,000 | Estimated | 3 | |
| Direction of the pitch | 40° east of north | Calculated | 2 | |
| Depth of the buildings | Main 68.8, Anfield Road 61.9, Kop 56.8, Dalglish 35.2 | Calculated | 2 | Outer walls and roofs, so an upper limit for the seating |
| Length of the buildings | Main 141.7, Anfield Road 135.0, Kop 116.6, Dalglish 108.6 | Calculated | 2 | |

The figures from source 3 are marked as estimated because only a search excerpt could be read; the site did not let us open the page. The four stands add up to 60,985.

## 3. Model parameters

+X points to the Anfield Road end in the northeast, called "North goal" in the app, and −X to the Kop. +Z is the Dalglish side in the southeast.

| Level | Rows | Angle | First to last floor height | C-value (mm) | Seats |
|---|---|---|---|---|---|
| Dalglish lower | 34 | 26 | 1.0 to 13.2 | 11 to 52 | 6,630 |
| Dalglish upper | 23 | 35 | 13.7 to 25.4 | 15 to 25 | 4,752 |
| Anfield Road lower | 40 | 24 | 1.0 to 14.2 | 4 to 24 | 7,092 |
| Anfield Road upper | 37 | 34 | 17.5 to 36.0 | 48 to 85 | 8,742 |
| Main lower | 40 | 24 | 1.0 to 14.2 | 4 to 24 | 9,188 |
| Main middle | 14 | 30 | 16.6 to 22.3 | 35 to 44 | 3,304 |
| Main upper | 34 | 34 | 24.4 to 41.3 | 41 to 63 | 8,028 |
| Kop | 69 | 26 | 1.0 to 26.2 | 6 to 52 | 12,788 |

- Rows, angles and heights are estimated. The C-value is how far the sight line to the near pitch line passes above the eyes of the person in front, not above their head.
- The stands start 5 from the pitch lines, estimated from photos. The building outlines leave only 3.4, but they include the roofs.
- Each stand covers its straight side and part of the corners, and never crosses the diagonal of a corner. How far each level reaches is estimated.
- Row depth of 0.76, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated. With them, the published seats fit into the depth of each building, which is a rough check of the row counts.
- The lower level of the Dalglish Stand has 34 rows. In a 35th row, the upper level would hide up to 16% of the pitch. How far the real upper level reaches over it was not found.
- The model has 60,524 seats, 1.2% fewer than 61,276.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The UEFA minimum average for the top stadium category (4). Not a figure for this stadium |
| Four lights at [±28, 28, 40] and [±28, 34, −40] | Estimated | Along the front edge of the two side roofs in photos |

## 4. Not in the model

- The roofs, their supports, the boxes and the screens. No size and position of anything that could block the view was found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-22 with photos on Wikimedia Commons: aerial views from 2023 ([1](https://commons.wikimedia.org/wiki/File:2023_07_31_arne_mueseler_00005-Verbessert-RR_(53106668815).jpg), [2](https://commons.wikimedia.org/wiki/File:2023_07_31_arne_mueseler_00001-Verbessert-RR_(53106257591).jpg)), [the Main Stand](https://commons.wikimedia.org/wiki/File:Panorama_of_Anfield_with_new_main_stand_(29676137824).jpg) and [the Dalglish Stand](https://commons.wikimedia.org/wiki/File:The_Centenary_Stand_from_the_Kop,_Anfield_(geograph_4705620).jpg). The photos are not stored in this repository.

| Part | Match |
|---|---|
| Number of levels in each stand | Yes |
| Main Stand the highest, Dalglish Stand the lowest and shallowest | Yes |
| Shallow middle level in the Main Stand | Yes |
| Shape of the corners | Partly. Simplified to diagonals |
| Roofs | Left out |

## 6. Sources

All were accessed on 2026-12-22. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Anfield | Wikipedia | https://en.wikipedia.org/wiki/Anfield |
| 2 | Pitch and building outlines | OpenStreetMap contributors | https://www.openstreetmap.org/way/124589354 , https://www.openstreetmap.org/way/188699284 , https://www.openstreetmap.org/way/188699281 , https://www.openstreetmap.org/way/188699283 , https://www.openstreetmap.org/way/188699282 |
| 3 | Anfield Stadium: Stand-by-Stand Information | This Is Anfield (search excerpt only) | https://www.thisisanfield.com/clubinfo/anfield/stands/ |
| 4 | UEFA stadium categories | Wikipedia | https://www.wikipedia.org/wiki/UEFA_Stadia_List |
