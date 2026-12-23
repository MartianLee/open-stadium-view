# Wembley Stadium, London

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

England's national stadium, reopened in 2007. The seats on each level are published by the stadium. Rows, angles and the distance to the pitch were not found.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 90,000 | Confirmed | 1, 2 | |
| Lower / middle / upper level | 34,303 / 16,532 / 39,165 | Confirmed | 1 | They add up to 90,000 |
| Pitch | 105 × 68 | Confirmed | 3 | Named as the same size as Tottenham's |
| Height of the roof above the pitch | 52 | Confirmed | 1, 2 | |
| Direction of the pitch | East to west | Calculated | 4 | The long axis points to 90° on the map |
| Length of the roof | 268 | Calculated | 4 | |

## 3. Model parameters

+X points to the east end and +Z to the south side. All three levels run all the way around.

| Parameter | Lower | Middle | Upper | Status |
|---|---|---|---|---|
| Distance from the pitch to the front of the level, sides | 12.0 | 43.0 | 53.0 | Estimated |
| Rows | 41 | 15 | 31 | Estimated |
| Angle | 23 | 26 | 32 | Estimated |
| First to last floor height | 1.5 to 15.1 | 17.5 to 23.0 | 26.5 to 41.5 | Estimated |
| Sections | 44 | 52 | 52 | Estimated |
| C-value to the touchline (mm) | 46 to 155 | 36 to 45 | 59 to 84 | Calculated |
| Seats | 34,868 | 16,300 | 39,168 | Calculated |

- The C-value is how far the sight line to the near pitch line passes above the eyes of the person in front, not above their head.
- At the ends the lower level starts 13.5 from the goal line. The corner radius at the front is 30. Both are estimated from photos, which show wide margins.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.88 are estimated.
- The model has 90,336 seats, 0.4% more than 90,000. The rows were fitted to the seats per level, so this match does not support them.
- **Check against the outline**: the stands end 131.8 from the center along X, or 264 end to end, just inside the 268 of the roof on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The UEFA minimum average for the top stadium category (5). Not a figure for this stadium |
| Four lights at [±30, 45, ±55] | Estimated | Rows of lights under the north and south roof in photos |

## 4. Not in the model

- The arch, the roof and two large screens. The size and position of the screens were not found, so the model has no obstacles. The stadium says that no seat has an obstructed view (1).

## 5. Photo comparison

Compared by eye on 2026-12-22 with two panoramas on Wikimedia Commons: [2018](https://commons.wikimedia.org/wiki/File:Wembley_Stadium_panorama,_Tottenham-ManCity,_2018.jpg) and [an American football game](https://commons.wikimedia.org/wiki/File:Wembley_Stadium_panorama.jpg). The photos are not stored in this repository.

| Part | Match |
|---|---|
| Three continuous levels, the middle one shallow | Yes |
| Wide margin around the pitch, rounded corners | Yes |
| Openings and boxes between the levels | Left out |
| Roof, arch, screens | Left out |

## 6. Sources

All were accessed on 2026-12-22. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Stats and Facts | Wembley Stadium | https://help.wembleystadium.com/support/solutions/articles/7000028145-stats-and-facts |
| 2 | Wembley Stadium | Wikipedia | https://en.wikipedia.org/wiki/Wembley_Stadium |
| 3 | Tottenham Hotspur Stadium | Wikipedia | https://en.wikipedia.org/wiki/Tottenham_Hotspur_Stadium |
| 4 | Pitch and roof outlines | OpenStreetMap contributors | https://www.openstreetmap.org/way/116539074 , https://www.openstreetmap.org/way/116537666 |
| 5 | UEFA stadium categories | Wikipedia | https://www.wikipedia.org/wiki/UEFA_Stadia_List |
