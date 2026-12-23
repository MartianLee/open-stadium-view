# Ryōgoku Kokugikan, Tokyo

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

Tokyo's sumo hall, opened in 1985. The ring and the total number of seats are published. Rows, heights and distances were not found.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 11,098 | Confirmed | 1 |  |
| Ring | 4.55 across | Confirmed | 3 | 15 shaku |
| Platform | 6.7 square | Confirmed | 3 |  |
| Height of the platform in Tokyo | 0.55 | Confirmed | 3 | Since 2026. 0.58 elsewhere |
| Roof area | 8,360 m² | Confirmed | 1 |  |
| Arena floor | 1,600 m² | Confirmed | 2 |  |
| Lights over the ring | 124 | Confirmed | 1 | For television |

## 3. Model parameters

+X points east and −X west, the sides the wrestlers enter from. +Z points south. The three areas run around all four sides.

| Parameter | Ringside | Box | Upper | Status |
|---|---|---|---|---|
| Distance from the center to the front of the area | 6.5 | 10.5 | 28.5 | Estimated |
| Rows | 5 | 32 | 14 | Estimated |
| Row depth | 0.7 | 0.65 | 0.85 | Estimated |
| Eye height above the floor | 0.8 | 0.8 | 1.2 | Estimated |
| First to last floor height | 0.0 to 0.2 | 0.4 to 5.0 | 8.0 to 13.9 | Estimated |
| Sections | 8 | 28 | 32 | Estimated |
| Seats | 344 | 5,928 | 4,688 | Calculated |

- Ringside and in the boxes people sit on the floor, so their eyes are lower. The boxes for four are only approximated: people sit 0.65 apart in rows 0.65 deep, as they would in a box about 1.3 square, but the model does not draw or group single boxes.
- The model has 10,960 seats, 1.2% fewer than 11,098. The rows were fitted to this number, so the match does not support them. The number of seats in each area was not found.
- **Check against the roof**: the upper floor ends 40.4 from the center. A square of that size covers 6,529 m², less than the 8,360 m² of the roof.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,500 lux on the ring, 400 lux in the stands | Estimated | No figure was found. Photos show the stands much darker |
| 124 lights | Confirmed | Source 1 |
| Four lights at [±8, 22, ±8] and a 34 × 34 grid | Estimated | No figure was found |

## 4. Not in the model

- The roof that hangs over the ring. It weighs 6.25 tons (3), but its size and height were not found, so the model has no obstacles.
- The walkways, the judges' cushions and the box seats on the upper floor. Its front rows have tables.

## 5. Photo comparison

Compared by eye on 2026-12-22 with photos on Wikimedia Commons: [the January tournament of 2014](https://commons.wikimedia.org/wiki/File:Inside_the_Ryogoku_Kokugikan_at_the_2014_January_Sumo_Tournament.jpg) and [an amateur tournament](https://commons.wikimedia.org/wiki/File:Amateur_sumo_tournament_2014-08-06.jpg). The photos are not stored in this repository.

| Part | Match |
|---|---|
| Ring on a square clay platform | Yes. The sloping sides are drawn straight |
| Gently sloping boxes on the first floor, steeper chairs above | Yes |
| Bright ring and dark stands | Yes |
| Hanging roof, banners | Left out |

## 6. Sources

All were accessed on 2026-12-22. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Ryōgoku Kokugikan | Wikipedia | https://en.wikipedia.org/wiki/Ry%C5%8Dgoku_Kokugikan |
| 2 | Ryogoku Kokugikan | Tokyo Unique Venues | https://uniquevenues-en.metro.tokyo.lg.jp/pdf/22017.pdf |
| 3 | Dohyō | Wikipedia | https://en.wikipedia.org/wiki/Dohy%C5%8D |
