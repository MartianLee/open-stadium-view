# Lord's Cricket Ground, London

Researched on 2026-12-24. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of the Marylebone Cricket Club since 1814. Its separate stands come from different decades. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 31,180 | Confirmed | 1 | The Wikipedia article gives 31,100 (2) |
| Compton and Edrich stands | 11,600 together, in three levels | Confirmed | 1, 3 |  |
| Height of the floodlights | 48 | Confirmed | 2 |  |
| Slope of the ground | About 2.5 | Confirmed | 2 | Not modeled |
| Playing area | 159.7 × 131.3 | Calculated | 4 |  |
| Direction of the ground | 53° east of north | Calculated | 4 |  |

## 3. Model parameters

+X points to the Nursery End and -X to the Pavilion End. All stands lie on one ellipse around the playing area.

| Parameter | EdrichLower | EdrichMiddle | EdrichUpper | ComptonLower | ComptonMiddle | ComptonUpper | GrandLower | GrandUpper | WarnerLower | WarnerUpper | Pavilion | AllenLower | AllenUpper | TavernLower | TavernUpper | MoundLower | MoundUpper | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 5.2 | 21.2 | 25.2 | 5.2 | 21.2 | 25.2 | 5.2 | 18.2 | 5.2 | 18.2 | 5.2 | 5.2 | 16.2 | 5.2 | 18.2 | 5.2 | 19.7 | Estimated |
| Rows | 24 | 8 | 21 | 24 | 8 | 21 | 21 | 15 | 21 | 13 | 16 | 17 | 10 | 21 | 13 | 21 | 12 | Estimated |
| Angle | 17 | 27 | 33 | 17 | 27 | 33 | 17 | 33 | 17 | 33 | 21 | 17 | 33 | 17 | 33 | 17 | 33 | Estimated |
| First to last floor height | 0.6 to 6.3 | 9 to 11.8 | 15 to 25.4 | 0.6 to 6.3 | 9 to 11.8 | 15 to 25.4 | 0.6 to 5.6 | 9.5 to 16.8 | 0.6 to 5.6 | 9.5 to 15.7 | 0.6 to 5.1 | 0.6 to 4.6 | 8.5 to 13.2 | 0.6 to 5.6 | 9.5 to 15.7 | 0.6 to 5.6 | 10.5 to 16.2 | Estimated |
| Sections | 9 | 9 | 9 | 9 | 9 | 9 | 14 | 14 | 6 | 6 | 7 | 4 | 4 | 8 | 8 | 9 | 9 | Estimated |
| C-value to the edge of the field, +Z side (mm) | -6 to -2 | 18 to 21 | 8 to 13 | -6 to -2 | 18 to 21 | 8 to 13 | -6 to -2 | 37 to 57 | -6 to -2 | 39 to 57 | 14 to 38 | -6 to -2 | 37 to 50 | -6 to -2 | 39 to 57 | -6 to -2 | 38 to 52 | Calculated |
| Seats | 2,363 | 887 | 2,579 | 2,363 | 887 | 2,579 | 4,000 | 3,212 | 1,547 | 1,080 | 1,198 | 708 | 462 | 2,157 | 1,491 | 2,392 | 1,543 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 31,448 seats, 0.9% more than 31,180. The rows were fitted to this total, so the match does not support them.
- The order and the ends of the stands follow the map. Their numbers of levels follow photos, and the Pavilion is one block instead of a house with balconies.
- The boundary is an oval of 150 × 122, about 5 inside the edge of the playing area. This is an estimate, because the rope moves from match to match.
- The Compton and Edrich stands have 11,658 seats in the model, 0.5% more than the confirmed 11,600.
- A negative C-value means that a person in front can hide the boundary rope nearest to the seat, but not the middle of the field.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,700 lux | Estimated | Borrowed from Michigan Stadium. Not a figure for this venue |
| Four lights at [±80, 48, ±75] | Estimated | The height is confirmed, the positions are estimates |

## 4. Not in the model

- The Media Centre between the Compton and Edrich stands, the roofs, the balconies of the Pavilion and the slope of the ground.
- The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-24 with photos of the [Compton Stand](https://commons.wikimedia.org/wiki/File:Lords_Compton_Stand_Oct_2021.jpg), the [Grand Stand](https://commons.wikimedia.org/wiki/File:Lord%27s_Cricket_Ground_Grand_Stand.jpg) and the [south stands](https://commons.wikimedia.org/wiki/File:Lords_south_stands.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| Separate stands with gaps | Yes |
| Three levels in the Compton Stand | Yes |
| Two main levels in the Grand, Mound and Tavern stands | Yes, without the row of boxes between them |
| Roofs, Media Centre, Pavilion balconies | Left out |

## 6. Sources

All were accessed on 2026-12-24. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Gerald Corbett and Clare Connor unveil new Compton and Edrich Stands | Lord's | https://www.lords.org/lords/news-stories/gerald-corbett-and-clare-connor-unveil-new-compton |
| 2 | Lord's | Wikipedia | https://en.wikipedia.org/wiki/Lord%27s |
| 3 | 2021: the new Compton and Edrich Stands are completed | Lord's | https://www.lords.org/lords/our-history/father-time-wall/2021-the-new-compton-and-edrich-stands-are-complet |
| 4 | Playing area | OpenStreetMap contributors | https://www.openstreetmap.org/way/19790003 |
