# Melbourne Cricket Ground

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly
- **Calculated**: derived arithmetically from other values
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

An oval stadium for cricket and Australian football with about 95,000 seats. Two four-tier stands close the ring. The capacity, the field, the number of tiers, the height of the southern stand and the light towers are confirmed. Rows, angles and seats by tier are estimated.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 100,024, about 95,000 of them seats | Confirmed | 1, 2 | The rest is standing room |
| Cricket field | 172.9 × 147.8 | Confirmed | 1 | |
| Arena from fence to fence | 174 × 149 | Confirmed | 1, 2 | Source 2 also gives 173.6 × 148.4 |
| Bowling ends | Members End (north), Shane Warne Stand End (south) | Confirmed | 1 | |
| Shane Warne Stand | 324 long, 45 high, four tiers | Confirmed | 3 | |
| Northern Stand | 55,000 seats, four tiers | Confirmed | 4 | |
| Length of the Northern Stand | 400 | Estimated | | Seen only in a search excerpt |
| Light towers | Six, about 75 high plus a 10 m head frame | Confirmed | 2, 5 | |
| Scoreboards | Two, 25.24 × 13.17 | Confirmed | 2 | Exact position not found |
| Cricket pitch | 20.12 × 3.05 | Confirmed | 6 | |
| Wicket | 0.711 high, 0.229 wide | Confirmed | 7 | |

## 3. Model parameters

The origin is the center of the pitch. X runs along the pitch between the wickets, with +X as north, and Z points east. The long axis of the field is therefore Z.

Every tier is an ellipse that follows the field, with the first row 5 behind the boundary (estimated). Both stands use the same tiers.

| Parameter | A | B | C | D | Status |
|---|---|---|---|---|---|
| Sections | 40 | 40 | 40 | 48 | Estimated |
| Rows | 24 | 14 | 14 | 25 | Estimated |
| Distance from the first row of A | 0 | 16 | 25 | 36.6 | Estimated |
| First-row floor height | 1 | 11.5 | 20 | 27 | Estimated |
| Rise per row | 0.30 | 0.40 | 0.46 | 0.50 | Estimated |
| Angle | 20.6 | 26.6 | 29.9 | 32.0 | Calculated |

- The row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and seat fill ratio of 0.888 are estimated.
- The model has 95,020 seats, 20 more than 95,000. The fill ratio was fitted to the total, so this match does not support the row counts.
- **Height check**: the last row ends at 39.5, below the 45 m stand with its roof.
- **Length check**: the two stands add up to 724 m. The model's ring is about 540 m long at the first row and 890 m at the last, so 724 m falls within the seating.
- Section names are a tier letter and a serial number, and differ from the official bays.

### Match lighting

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures | 1,350 | Calculated | 950 on the towers (5) and 400 under the roof (8) |
| Average horizontal illuminance | 1,700 lux | Estimated | Not published. Borrowed from Michigan Stadium |
| Light height | 75 | Confirmed | 5 |
| Representative lights | Four at [±95, 75, ±115] | Estimated | Six towers simplified to four |

The stadium is in the southern hemisphere, so the daytime sun is in the north.

## 4. Things that can block the view

The model has no obstacles. The size of the scoreboards is confirmed, but not their exact position, and no rail dimensions were found. The app therefore shows "No obstacles to check". The wickets are drawn but are not part of the verdict.

## 5. Conflicts and missing items

- **Number of tiers in the southern stand**: a search excerpt gives three. The builder's four was used.
- **Tower height**: 75 without the head frame, 85 with it (5).
- **Not found**: rows and seats by tier, angles, tier heights, distance from the boundary to the first row, illuminance, tower coordinates.

Ticket sellers' seating charts and photos of the view from seats were not used.

## 6. Sources

All were accessed on 2026-12-22.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Melbourne Cricket Ground | Wikipedia | https://en.wikipedia.org/wiki/Melbourne_Cricket_Ground |
| 2 | MCG | Austadiums | https://www.austadiums.com/stadiums/mcg |
| 3 | MCG Great Southern Stand (The Shane Warne Stand) | John Holland (builder) | https://johnholland.com.au/what-we-do/our-projects-and-specialisations/mcg-great-southern-stand-the-shane-warne-stand |
| 4 | MCG Northern Stand | COX Architecture (architects) | https://www.coxarchitecture.com.au/project/mcg-northern-stand/ |
| 5 | Light Towers | Melbourne Cricket Ground | https://www.mcg.org.au/about/stadium-operations/light-towers |
| 6 | Cricket pitch | Wikipedia | https://en.wikipedia.org/wiki/Cricket_pitch |
| 7 | Wicket | Wikipedia | https://en.wikipedia.org/wiki/Wicket |
| 8 | MCG improves fan experience with new lighting and PA system | Austadiums | https://www.austadiums.com/news/769/mcg-improves-fan-experience-with-new-lighting-and-pa-system |
