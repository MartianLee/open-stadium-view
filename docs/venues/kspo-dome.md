# KSPO Dome (Olympic Gymnastics Arena), Seoul

Researched on 2026-12-22. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on a published drawing that states its scale
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

A round arena in Olympic Park, built for gymnastics at the 1988 Olympics and rebuilt as a concert venue by 2018. Handball was also played there in 1988, so the model shows a handball court: it has a target at each end, which the view check needs. The number of blocks and seats on each floor and the radius of the dome are confirmed. Rows, angles and brightness are estimated.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Construction | 1984-08-31 to 1986-04-30 | Confirmed | 2 | Rebuilt from 2016 to 2018 |
| Capacity | 15,000 seats | Confirmed | 1 | The same page also gives 14,594 people |
| Floor 2 | 22 blocks, 6,472 seats | Confirmed / Calculated | 1 | Sum of the seats per block |
| Floor 3 | 30 blocks, 7,477 seats | Confirmed / Calculated | 1 | Sum of the seats per block. Box seats are not counted |
| Floors 2 and 3 together | 13,949 seats | Calculated | 1 | |
| Building area, total floor area | 14,016 m², 30,548 m² | Confirmed | 1 | |
| Dome radius to the compression ring | 196 ft 6 in (59.9) | Confirmed | 3 | Dimension on a section printed in *Architectural Record* in 1988. The article's text gives a diameter of 390 ft (118.9) |
| Radius of the middle hoop | 32.0 | Calculated | 3 | 196.5 − 44 − 47.5 ft |
| Height of the middle hoop above the floor | 21.7 | Calculated | 3 | Measured on the section |
| Handball in 1988 | Played here | Confirmed | 4 | |
| Handball court, goal | 40 × 20, goal 3 × 2 | Confirmed | 5 | |

The seats per block come from the operator's own text, not from a ticket seller. Only the totals per floor are used.

## 3. Model parameters

The origin is the center of the court and X runs between the goals. The direction of the court was not found, so the goals are named 1 and 2.

| Parameter | Floor 2 `L` | Floor 3 `U` | Status |
|---|---|---|---|
| Blocks | 22 | 30 | Confirmed |
| Rows | 16 | 13 | Estimated |
| Radius of the first row | 33 | 47 | Estimated |
| Row depth | 0.80 | 0.85 | Estimated |
| First-row floor height | 3.5 | 10.5 | Estimated |
| Rise per row | 0.37 | 0.45 | Estimated |
| Angle | 24.8 | 27.9 | Calculated |
| Fill ratio | 0.84 | 0.89 | Estimated |
| Seats | 6,402 | 7,410 | Calculated |

- The seat pitch of 0.5 and eye height of 1.2 are estimated.
- The model has 13,812 seats, 137 (1.0%) fewer than 13,949. The fill ratios were fitted to the totals, so this match does not support the row counts.
- **Check against the section**: the stands end at a radius of 58.1, inside the 59.9 of the dome. On the section the seating rises at about 25°, starts about 5 above the floor at a radius of 37, and ends at about 16. The model has 5.4 at 37 and 15.9 in the last row.
- Section names are our own. The official blocks are numbered 1 to 52 and are not equally large.

### Match lighting

| Item | Value | Status | Basis |
|---|---|---|---|
| Position | Along the hoops of the dome | Confirmed | Photos of the dome (3) |
| Light height | 21.7 | Calculated | Middle hoop |
| Illuminance on the court | 1,500 lux | Estimated | Not found |
| Illuminance on the seating | 800 lux | Estimated | Not found |

The equipment may have changed in the rebuild. The app draws the lights as straight rows rather than rings.

## 4. Things that can block the view

The model has no obstacles, because no size and position was found for scoreboards or rails. The app therefore shows "No obstacles to check". The goals are drawn but are not part of the verdict.

## 5. Conflicts and missing items

- **Capacity**: the operator gives both 15,000 seats and 14,594 people on one page, and Korean Wikipedia gives 14,730. The sum of the numbered blocks was used because the model has only those.
- **Shape of the floor**: on the section, the lowest rows reach further down at the sides than at the ends. The model uses a circle.
- **Not found**: rows and angles after the rebuild, court direction, scoreboards, illuminance.

Left out of the model: floor seats, retractable seats, box seats, the roof and concert stages. The view of a concert stage is not shown.

## 6. Sources

All were accessed on 2026-12-22.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | KSPO-DOME (공연장안내) | KSPO&CO (operator) | https://www.ksponco.or.kr/olympicpark/menu.es?mid=a20301030800 |
| 2 | Olympic Gymnastics Arena | Wikipedia | https://en.wikipedia.org/wiki/KSPO_Dome |
| 3 | Structural Gymnastics for the Olympics, *Architectural Record*, September 1988, with [section](https://www.columbia.edu/cu/gsapp/BT/DOMES/SEOUL/sol-32.jpg) and [photos](https://www.columbia.edu/cu/gsapp/BT/DOMES/SEOUL/images.html) | Columbia University | https://www.columbia.edu/cu/gsapp/BT/DOMES/SEOUL/s-struc.html |
| 4 | Handball at the 1988 Summer Olympics | Wikipedia | https://en.wikipedia.org/wiki/Handball_at_the_1988_Summer_Olympics |
| 5 | Handball | Wikipedia | https://en.wikipedia.org/wiki/Handball |

## Photo comparison

Compared by eye on 2026-12-22 with model views. The photos are not stored in this repository. No photo of the whole seating bowl after the rebuild was found, so this is a weaker check than for the other venues.

Photos: [construction](https://www.columbia.edu/cu/gsapp/BT/DOMES/SEOUL/sol-20.jpg) and [ceiling](https://www.columbia.edu/cu/gsapp/BT/DOMES/SEOUL/1018-18.jpg) from the 1980s (3), and a [concert](https://commons.wikimedia.org/wiki/File:올림픽체조.jpg) after the rebuild.

| Part | Photo | Model | Match |
|---|---|---|---|
| Plan | Round bowl | Same | Yes |
| First row | Raised above the floor behind a wall | Same | Yes |
| Levels | Two, with a walkway between them | Same | Yes |
| Rows, block sizes | Not countable | Equal blocks | Not checked |
| Roof, hoops, ceiling equipment | Prominent | Only rows of lamps | No |
