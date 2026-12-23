# Maracanã, Rio de Janeiro

Researched on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The stadium of the 1950 and 2014 World Cup finals. Its two tiers were replaced by one continuous bowl in 2013. Row counts, stand angles and most distances to the field were not found, so they are estimates.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 73,139 | Confirmed | 1 | Reduced from 78,838, the figure on the map (2) |
| Pitch | 105 × 68 | Calculated | 2 | 104.8 × 68.0 on the map, rounded to the standard size |
| Opening in the seating bowl | 159.1 × 119.8 | Calculated | 3 |  |
| Outer edge of the stands | 303.9 × 293.5 | Calculated | 3 |  |
| Height of the stands | 32 | Calculated | 3 | A height tag on the map |
| Direction of the pitch | 31° east of north | Calculated | 2 |  |

## 3. Model parameters

+X points to the north end and -X to the south end. The bowl is one ellipse. The model splits it into two blocks where photos show the ring of boxes.

| Parameter | Lower | Upper | Status |
|---|---|---|---|
| Edge of the field to the front of the level, +Z side | 25.9 | 51.9 | Estimated |
| Rows | 30 | 38 | Estimated |
| Angle | 19 | 30 | Estimated |
| First to last floor height | 1.5 to 9.3 | 11 to 28 | Estimated |
| Sections | 48 | 60 | Estimated |
| C-value to the edge of the field, +Z side (mm) | 100 to 182 | 175 to 269 | Calculated |
| Seats | 27,108 | 46,648 | Calculated |

- The C-value is how far the sight line to the near edge of the field passes above the eyes of the person in front, not above their head.
- Row depth of 0.8, seat pitch of 0.5, eye height of 1.2 and a fill ratio of 0.9 are estimated.
- The model has 73,756 seats, 0.8% more than 73,139. The rows were fitted to this total, so the match does not support them.
- **Check against the outline**: the seats span 271.2 × 231.8, inside the 303.9 × 293.5 on the map. The front of the seats follows the opening on the map.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The same value as Wembley, the UEFA minimum average for the top stadium category. Not a figure for this stadium |
| Four lights at [±42, 35, ±38] | Estimated | Under the edge of the roof |

## 4. Not in the model

- The roof, the boxes and the screens. The size and position of the screens were not found, so the model has no obstacles.

## 5. Photo comparison

Compared by eye on 2026-12-23 with an [exterior photo from 2022](https://commons.wikimedia.org/wiki/File:Maracana_2022.jpg) and small previews of interior photos on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| One continuous oval bowl | Yes |
| Band of boxes at the rear | Only as a gap between the blocks |
| Roof, screens | Left out |

## 6. Sources

All were accessed on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Maracanã Stadium | Wikipedia | https://en.wikipedia.org/wiki/Maracan%C3%A3_Stadium |
| 2 | Pitch | OpenStreetMap contributors | https://www.openstreetmap.org/way/1361281074 |
| 3 | Stands | OpenStreetMap contributors | https://www.openstreetmap.org/relation/5588917 |
