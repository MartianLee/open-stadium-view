# La Bombonera, Buenos Aires

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Boca Juniors, with three steep, stacked levels on three sides and a flat stand of boxes on the fourth. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 58,305 | Confirmed | 1 | About 57,200 in use. 58,840 in the Spanish article (2) |
| Pitch | 105 × 68 | Confirmed | 1 | 104.4 × 67.6 on the map (3) |
| Outline of the three-level stand | 188.3 × 114.8 | Calculated | 4 |  |
| Outline of the stadium | 188.2 × 124.4 | Calculated | 5 |  |
| Boxes | From 35 to 45 from the middle, 113 long | Calculated | 6 |  |
| Direction of the pitch | 26° west of north | Calculated | 3 |  |

## 3. Model parameters

+X points to the north goal, -X to the south goal and +Z to the boxes in the east.

| Parameter | Lower | Middle | Upper | PalcosA | PalcosB | PalcosC | PalcosD | Status |
|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 6 | 18 | 26 | 3 | 5.4 | 6.4 | 7.4 | Estimated |
| Rows | 28 | 24 | 28 | 4 | 2 | 2 | 2 | Estimated |
| Angle | 27 | 39 | 46 | 27 | 27 | 27 | 27 | Estimated |
| First to last floor height | 1.2 to 9.6 | 12 to 23 | 25 to 41.7 | 1 to 2.2 | 7 to 7.4 | 11 to 11.4 | 15 to 15.4 | Estimated |
| Sections | 44 | 44 | 44 | 16 | 16 | 16 | 16 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 23 to 74 | 27 to 46 | 14 to 22 | -95 to -69 | -642 to -642 | -926 to -926 | -1144 to -1144 | Calculated |
| Seats | 16,412 | 17,168 | 22,660 | 704 | 352 | 354 | 354 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.6 or 0.8, seat pitch of 0.405 or 0.5, eye height of 1.2 and a fill ratio of 0.8 or 0.9 are estimated.
- The model has 58,004 seats, 0.5% fewer than 58,305. The rows were fitted to this total, so the match does not support them.
- The capacity includes standing places. The model draws all of them as seats, close together, so its rows and angles stand in for terraces.
- **Check against the outline**: the seats span 188.2 × 123.7, inside the stadium on the map.
- The four rows of boxes and seats on the east side have 1,764 places together in the model.
- From some of the boxes, the edge of their own floor hides up to about 7% of the pitch.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±48, 42, ±46] | Estimated | No figure was found |

## 4. Not in the model

- The fences in front of the stands, the pillars of the boxes and the scoreboard. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [boxes](https://commons.wikimedia.org/wiki/File:AR_Buenos_Aires_(La_Boca)_0702_165_(17189331656).jpg) and [stands at night](https://commons.wikimedia.org/wiki/File:Bombonera_de_noche_2010.jpg) and [stands during a match](https://commons.wikimedia.org/wiki/File:Boca_juniors_and_sao_paulo_-_recopa_sudamericana_of_2006_-_01.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three steep levels in a horseshoe | Yes |
| Flat stand with rows of boxes | Yes, simplified |
| Fences, standing places | Left out, drawn as seats |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | La Bombonera | Wikipedia | https://en.wikipedia.org/wiki/La_Bombonera |
| 2 | Estadio Alberto J. Armando | Wikipedia (Spanish) | https://es.wikipedia.org/wiki/Estadio_Alberto_J._Armando |
| 3 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/105653198 |
| 4 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/way/369948707 |
| 5 | Stadium | OpenStreetMap contributors | https://www.openstreetmap.org/way/248598885 |
| 6 | Boxes | OpenStreetMap contributors | https://www.openstreetmap.org/way/503647155 |
