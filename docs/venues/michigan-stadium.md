# Michigan Stadium, Ann Arbor

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

A college football stadium with one continuous bowl and an official capacity of 107,601. The capacity, the 44 sections, the outline of the original bowl, the video boards and the lighting are confirmed. The current row count, row depth and distance to the sidelines are estimated.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Opening | 1927 | Confirmed | 1 | |
| Capacity | 107,601 | Confirmed | 1 | |
| Sections and rows as built | 44 sections, 72 rows | Confirmed | 2 | Source 3 writes "some seventy rows" |
| Outline of the original bowl | 756 × 586 ft (230.4 × 178.6) | Confirmed | 3 | Before the later extensions |
| Field | 360 × 160 ft (109.73 × 48.77) | Confirmed | 4 | Includes both end zones |
| Crossbar | 10 ft (3.05) high, uprights 18 ft 6 in (5.64) apart | Confirmed | 4 | On the end line |
| Video boards | 152 × 55 ft (46 × 17), north and south ends | Confirmed | 1 | Installed before the 2023 season |
| Depth of the field below ground | 50 ft (15.2) | Estimated | 5 | Seen only in a search excerpt; the page would not open |
| Current rows | 91 to 98 | Not settled | | Only in search excerpts, which disagree |

## 3. Model parameters

The origin is the center of the field. X runs between the goals, with +X as north, and Z points east.

| Parameter | Value | Status | Basis |
|---|---|---|---|
| First-row half-widths | X 64.4, Z 37.9 | Estimated | 9.5 behind the end line and 13.5 from the sideline |
| Corner radius | 18 | Estimated | |
| Sections | 44 | Confirmed | Named S1 to S44. Where the official numbers start was not confirmed, so these are our own names |
| Rows | 92 | Estimated | Within the reported range |
| Row depth | 0.70 | Estimated | See the check below |
| Rise per row | 0.212 | Estimated | 50 ft over 72 rows |
| Angle | 16.8 | Calculated | |
| First-row floor height | 1.0 | Estimated | |
| Seat pitch | 0.457 | Estimated | 18 in per person on a bench |
| Seat fill ratio | 0.94 | Estimated | Fitted to the capacity |

- **Outline check**: with these values, 70 rows end at half-widths of 113.0 and 86.5. The documented outline gives 115.2 and 89.3, which leaves 2.2 to 2.8 for the walkway behind the top row.
- The model has 106,940 seats, 661 (0.6%) fewer than 107,601. The fill ratio was fitted to the total, so this match does not support the row count.
- The real bowl gets steeper toward the top. The model uses one slope.
- The suite and club buildings on the east and west sides are left out.

### Match lighting

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures | 288 | Confirmed | 6 |
| Average horizontal illuminance | 1,700 lux | Confirmed | 6 |
| Representative lights | Four at [±45, 45, ±105] | Estimated | Above the east and west sides |

## 4. Things that can block the view

| ID | Center | Size [X, Y, Z] | Status |
|---|---|---|---|
| `north`, `south` | [±134, 34, 0] | [1, 17, 46] | Width and height confirmed. Thickness, height above the field and distance from the end line estimated |

The boards stand behind the last row, so they block none of the three points from any seat. Rail positions and sizes were not found.

## 5. Conflicts and missing items

- **Original rows**: 72 (2) and about 70 (3). The outline check uses 70 and the slope uses 72.
- **Not found**: the current row count from an official source, row depth, slope, seat width, distance to the sidelines, lighting positions.

Ticket sellers' seating charts and photos of the view from seats were not used.

## 6. Sources

All were accessed on 2026-12-22.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Michigan Stadium | Wikipedia | https://en.wikipedia.org/wiki/Michigan_Stadium |
| 2 | Michigan Stadium | University of Michigan Athletics | https://mgoblue.com/sports/2017/6/16/facilities-michigan-stadium-html |
| 3 | Michigan Stadium | University of Michigan | http://milproj.dc.umich.edu/mort/athletic/Michigan%20Stadium/index.html |
| 4 | American football field | Wikipedia | https://en.wikipedia.org/wiki/American_football_field |
| 5 | Michigan Stadium history | Bentley Historical Library (search excerpt only) | https://bentley.umich.edu/athdept/stadium/stadtext/stadbild.htm |
| 6 | Michigan Stadium | Musco Lighting | https://www.musco.com/we/project/michigan-stadium/ |
