# Tottenham Hotspur Stadium, London

Researched on 2026-12-22. The ends of the stands were checked again on 2026-12-23. Lengths are in meters and angles in degrees.

- **Confirmed**: a value given in a source that was opened directly, including unit conversion
- **Calculated**: derived arithmetically from other values, or measured on OpenStreetMap
- **Estimated**: set to complete the model because no public figure was found. Do not cite it as a measurement.

## 1. Summary

The home of Tottenham Hotspur since 2019. Unusually many figures that decide the view are public: the distance from the pitch to the stands, the height of each stand and the angle of the South Stand. The seats in the other stands, the rows and most angles are not.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Capacity | 62,850 | Confirmed | 1 | |
| Pitch | 105 × 68 | Confirmed | 1 | |
| Front of the stands to the pitch | 7.97 in the east, north and west, 4.985 in the south | Confirmed | 1 | The club gives a range of 4.9 to 7.9 (2) |
| South Stand | One level, 17,500 seats, 34.1 high, 34° | Confirmed | 1, 2 | The club confirms the seats and "more than 34 metres" |
| North Stand | Three levels, 35.5 high | Confirmed | 1 | |
| East and West Stands | Four levels, 33.8 and 33.2 high. Two of the levels are smaller | Confirmed | 1 | About 8,000 premium seats in total |
| Steepest angle | 35° | Confirmed | 1 | The maximum allowed in Britain |
| Building | About 48 high, 250 long and 200 wide | Confirmed | 1 | |
| Direction of the pitch | North to south | Calculated | 3 | The long axis of the outline is within 1° of north |
| Floodlights | 324 LED lights under the roof, in clusters of six | Confirmed | 4 | |

## 3. Model parameters

+X points to the North Stand and +Z to the East Stand. The front edge is a rounded rectangle at the confirmed distances. The corner radius of 8 is estimated.

| Level | Rows | Angle | First to last floor height | C-value (mm) | Status |
|---|---|---|---|---|---|
| Lower: E, N, W and the corners between them | 30 | 22 | 1.0 to 10.4 | 30 to 103 | Estimated |
| South, including its two corners | 65 | 34 | 1.0 to 33.4 | 20 to 174 | Angle confirmed, rest estimated |
| Second: E and W | 10 | 29 | 11.5 to 15.5 | 46 to 56 | Estimated |
| Second: N and its corners | 14 | 31 | 12.5 to 18.7 | 47 to 63 | Estimated |
| Third: E and W | 9 | 33 | 16.6 to 20.8 | 42 to 49 | Estimated |
| Upper: E / N and corners / W | 23 / 25 / 22 | 35 | 21.9 to 34.2 / 35.3 / 33.7 | 14 to 22 | Estimated |

- The C-value is how far the sight line to the near pitch line passes above the eyes of the person in front, not above their head.
- Row depth of 0.8 (0.75 in the South Stand), seat pitch of 0.5 and eye height of 1.2 are estimated.
- The model has 61,943 seats, 1.4% fewer than 62,850. The South Stand has 17,221 of its 17,500. Rows and fill ratios were fitted to the totals and heights, so these matches do not support them.
- The last floor of each stand is within 1 of its confirmed height. The sources do not say from where the height is measured.
- The real South Stand is less steep near the front and has a walkway in the middle. The model uses the one published angle throughout.
- Above the walkway, the ends of the South Stand slope back, so the last row is the shortest. The photos in section 5 show this at both corners. The designer says that the large step at the walkway lines up with the middle level of the other stands (6), so the slope starts at row 22, level with the front of the second level. It takes 65% of the outer section's width at the last row, which is estimated by eye and by which seats the side stands would block.
- The third level in the east and west has nine rows. In a tenth row, the upper level would hide a third of the pitch. How far the real upper level reaches over it was not found.
- Small gaps without seats, 11% of a corner, separate levels at different heights. They are estimated.
- Each upper level is filled down to the ground behind the level below, with a plain wall that does not copy the real facade. In photos, the upper level of the side stands reaches farther south toward its back, and there is glass and open concourse under its end. In the model every row ends on one line, above a wall.
- The side stands still hide a far corner of the pitch from a few seats at the ends of the South Stand and of the second level in the north corners, at most about 3% of it. No checked seat loses one of the three points. `tests/tottenhamHotspur.test.ts` checks the ends and the middle of the last row of every level, and every fourth row at the ends of the South Stand.

### Match lighting

| Item | Status | Basis |
|---|---|---|
| 1,400 lux | Estimated | The UEFA minimum average for the top stadium category (5). Not a figure for this stadium |
| Four lights at [±30, 38, ±42] | Estimated | Under the inner edge of the roof in photos |

## 4. Not in the model

- The roof, and the four LED screens inside. Their size and position were not found, so the model has no obstacles.
- The layout for American football.

## 5. Photo comparison

Compared by eye on 2026-12-22, and the ends of the stands again on 2026-12-23, with [the South Stand](https://commons.wikimedia.org/wiki/File:Tottenham_Hotspur_Stadium_-_South_Stand_and_pitch_with_grow_lights.jpg), [the south-west](https://commons.wikimedia.org/wiki/File:South_stand_of_Tottenham_Hotspur_Stadium,_December_2020.jpg), [the whole South Stand](https://commons.wikimedia.org/wiki/File:Tottenham_Hotspur_Stadium_South_Stand.jpg) and [the North Stand](https://commons.wikimedia.org/wiki/File:View_of_North_Stand_in_Tottenham_Hotspur_Stadium.jpg) on Wikimedia Commons. The photos are not stored in this repository.

| Part | Match |
|---|---|
| One level in the south that wraps around both corners | Yes |
| Three levels in the north, four on the long sides | Yes |
| Upper level continuous around the north corners | Yes |
| Ends of the South Stand that slope back above the walkway | Yes, how far is estimated |
| Break in the slope of the South Stand, shape of the ends of the side stands | No |
| Roof, screens | Left out |

## 6. Sources

Sources 1 to 5 were accessed on 2026-12-22 and source 6 on 2026-12-23. Ticket sellers' seating charts and photos of the view from seats were not used.

| No. | Title | Publisher | URL |
|---|---|---|---|
| 1 | Tottenham Hotspur Stadium | Wikipedia | https://en.wikipedia.org/wiki/Tottenham_Hotspur_Stadium |
| 2 | The Stadium | Tottenham Hotspur | https://www.tottenhamhotspur.com/the-stadium/ |
| 3 | Outline of the stadium | OpenStreetMap contributors | https://www.openstreetmap.org/way/538300255 |
| 4 | Musco to light the pitch at new world-class stadium | Tottenham Hotspur | https://www.tottenhamhotspur.com/news/994018/musco-to-light-the-pitch-at-new-world-class-stadium |
| 5 | UEFA stadium categories | Wikipedia | https://www.wikipedia.org/wiki/UEFA_Stadia_List |
| 6 | Six Questions with Bowl Designer Dale Jennins | Populous | https://populous.com/six-questions-with-bowl-designer-dale-jennins-behind-the-design-at-tottenham-hotspur-stadium |
