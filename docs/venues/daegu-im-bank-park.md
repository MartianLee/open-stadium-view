# Daegu iM Bank Park modeling data

## 1. Summary

A football stadium with about 12,400 seats, home of Daegu FC. The stands are about 7 m from the pitch, the angle is steep, and all four sides have a roof. Public sources do not give the row counts, angles, step heights, building height or outer dimensions, so most values in section 4 are estimated.

Labels:
- **Confirmed**: the source text gives the value. If there is only one source, the notes say so.
- **Calculated**: worked out arithmetically from confirmed or model values.
- **Estimated**: set to complete the model; not a real dimension.

## 2. Key figures

| Item | Value | Status | Source | Notes |
|---|---|---|---|---|
| Current name | Daegu iM Bank Park (대구iM뱅크파크; the club writes 대구iM뱅크PARK) | Confirmed | 1, 2 | Change announced in January 2025. Articles from June and December 2026 use the same name |
| Earlier name | DGB Daegu Bank Park (2019 to 2025) | Confirmed | 1, 3 | The working name during construction and the name at AFC competitions was Daegu Forest Arena |
| Location, sport | 191 Goseong-ro, Buk-gu, Daegu; football | Confirmed | 3 | Site of the main stadium of the former Daegu Civic Stadium |
| Completion, first match | 2019-01-19, 2019-03-09 | Confirmed | 4, 5 | Wikipedia gives January 18 for completion |
| Seats (at opening) | 12,415 | Confirmed | 4, 5, 6 | Spectator seats. Whether standing places are included is not stated |
| Seats (later) | 12,419 | Confirmed | 7, 8 | Source 8 writes "12,419+50" after away seats were added in 2023 |
| Maximum capacity | 15,000 | Confirmed | 9, 10 | What it includes is not explained. See section 6 |
| Pitch size | 105 × 68 m | Estimated | 11 | K League recommended size. No measurement of this stadium was found |
| Field (turf) size | 117 × 83 m | Confirmed | 3 | Only on Wikipedia. Read as the turf, not the pitch lines |
| Pitch lines to the edge of the turf | 6.0 m at the goal line, 7.5 m at the touchline | Calculated | 3, 11 | (117−105)/2, (83−68)/2 |
| Pitch to stands | 7 m | Confirmed | 4, 6, 9, 12, 13 | Several outlets use the same value. SBS writes "at least 7 m". No article says where it is measured from |
| Levels | 3 floors above ground, with seating on levels 1 and 2 | Confirmed | 4, 14, 15 | The top, third floor has a walkway and table seats (16) |
| Total floor area | 25,472 m² or 25,261 m² | Confirmed | 4, 10 / 9, 15 | 25,472 m², from sources after completion, takes priority |
| Stand angle | "Steep", angle not published | Confirmed | 5 | An on-site article saying it is steeper than other football stadiums in Korea. No angle is given |
| Floor and frame | Lightweight aluminum floor, steel frame | Confirmed | 6, 14 | |
| Roof | All four sides | Confirmed | 13, 15, 17 | SBS says it covers almost every seat. Height and depth are not published |
| Auxiliary scoreboard | 14 m wide × 7 m high, between the W and N stands | Confirmed | 18 | Single source. Installed in 2020 |
| Outer dimensions, building height | Not found | - | - | Estimated in section 4 |

## 3. Information by stand

The N and S stands are behind the goals, and the E and W stands are along the touchlines.

| Stand | Public information | Status | Source | Notes |
|---|---|---|---|---|
| S (home supporters) | Includes a standing area, behind the goal, all unreserved at opening | Confirmed | 13, 19, 20 | The current standing capacity was not found |
| S (planned) | About 500 more standing places and new safety rails | Confirmed | 2, 20 | Announced on 2026-12-07. Left out of the model because the result of the national funding application is still pending |
| N | Sections N1 to N5. Has away and neutral supporter seats | Confirmed | 21, 22 | |
| N away seats | 622 seats: 572 plus 2 rows of 25 | Confirmed | 8 | The extra seats are on the top walkway |
| E | About 3,000 seats | Confirmed | 19 | Single source |
| E9 and E10 | About 500 existing seats replaced with 164 table seats | Confirmed | 16 | Average of about 250 seats per section before the change (calculated) |
| W | 700 seats | Confirmed | 19 | Single source. Unclear whether this is every seat or only those for season tickets |
| Top of S, E and N | 111 two-person tables, 222 seats | Confirmed | 16 | Introduced in 2024 |
| Level 1 / level 2 color | Sky blue / navy | Confirmed | 6, 14 | As announced before opening |
| Rows, seats, angle and first-row height by level | Not found | - | - | Estimated in section 4 |

## 4. Recommended model parameters

### Coordinates and plan

The origin is the center of the pitch. +X points to the N stand, −X to the S stand, +Y up, +Z to the E stand and −Z to the W stand. The plan is an octagon of 4 straight stands and 4 short corners at 45°. Which stands exist on each level, the number of rows and the corner shape were revised on 2026-12-22 after checking photos (26), so they are estimates.

| Parameter | Value | Status | Basis |
|---|---|---|---|
| Pitch | 105 × 68 | Estimated | K League recommended size (11) |
| Pitch lines to the front edge of the stands | 7.0 on all four sides | Estimated | Applies the reported 7 m equally to all four sides |
| E/W front edge | z = ±41.0, x = −55.5 to +55.5 | Calculated | 34 + 7, 59.5 − corner of 4 |
| N/S front edge | x = ±59.5, z = −37 to +37 | Calculated | 52.5 + 7, 41 − corner of 4 |
| Corner cut at the front edge | 4 | Estimated | Overhead photo (26): the N and S fronts are about 74 long |
| Direction in which corner stands recede | (±1, ±1)/√2 | Estimated | Simplified to 45° because there is no data on the corner shape |
| Seat pitch between centers | 0.50 | Estimated | FIFA recommended minimum (23) |
| Row depth | 0.80 | Estimated | FIFA recommended minimum (23) |
| Seated eye height | Floor + 1.20 | Estimated | Existing value in `docs/design.md` |

### Profile by level (shared by all stands)

Depth is the horizontal distance back from the front edge of the stand.

| Parameter | Level 1 | Level 2 | Status | Basis |
|---|---|---|---|---|
| Rows | 9 | 13 | Estimated | Depth of the level 1 stands in an overhead photo (26), then level 2 fitted to 12,415 seats |
| Depth start to end | 0 to 7.2 | 9.2 to 19.6 | Calculated | Rows × 0.8; the 2.0 walkway in between is estimated |
| First-row floor height | 1.50 | 6.30 | Estimated | Level 1 allows a view over the front rail and advertising boards. Level 2 is the last level 1 row at 4.70 + 1.60 |
| Rise per row | 0.40 | 0.52 | Estimated | Reflects reports that it is "steep" |
| Angle | 26.6° | 33.0° | Calculated | atan(0.40/0.80), atan(0.52/0.80). Within the UK seating limit of 35° (24) |
| Last-row floor height | 4.70 | 12.54 | Calculated | First row + (rows − 1) × rise |
| Last-row eye height | 5.90 | 13.74 | Calculated | Floor + 1.20 |

The seat depth of row r is `start depth + (r − 0.5) × 0.8`. The C-values calculated from this profile are 58 to 98 mm for level 1 and 101 to 151 mm for level 2. The reference point is the pitch line 7 m from the front edge. The C-value is how far the sight line passes above the eyes, not the top of the head, of the person in front, so these values do not show that the line clears their head. They are not the C-values of the real stadium.

### Seats by stand

| Stand | Sections | Level 1, 9 rows | Level 2, 13 rows | Total | Status |
|---|---|---|---|---|---|
| E | 10 | 1,640 | 2,550 | 4,190 | Estimated |
| W | 10 | 1,640 | None | 1,640 | Estimated |
| N | 5 | 1,115 | 1,800 | 2,915 | Estimated |
| S | 5 | 1,115 | 1,800 | 2,915 | Estimated |
| NE and SE corners | 1 each | None | 369 each | 738 | Estimated |
| Total | | 5,510 | 6,888 | **12,398** | Calculated |

- **Compared with capacity**: 17 (0.1%) fewer than 12,415. The rows get longer toward the back, with a pitch of 0.5 and a fill ratio of 0.82. The row count and the ratio were chosen to fit the total, so this match is not evidence for either.
- **E stand**: the model has clearly more than the reported "about 3,000". Section 6 covers this conflict.
- **W stand**: one level in front of the main building, which is left out. The NW and SW corners are open.
- **The number of N sections** is confirmed. The 10 E sections come from the section name E10, and the W and S stands mirror the E and N stands.

### Standing area, roof and outer shape

None of this is in the app. The values were worked out for the earlier model, which had 7 and 11 rows and seating in all four corners, and were not updated.

| Parameter | Value | Status | Basis |
|---|---|---|---|
| Standing area | Middle section of S level 1, 22 × 7 = 154 places | Estimated | Only its presence in the S stand is confirmed. Capacity and extent are unconfirmed |
| Standing eye height | Floor + 1.60 | Estimated | Approximate eye height of a standing adult |
| Top walkway | Depth 16.4 to 19.4, floor height 11.22 | Estimated | Last row + rise of 0.52, width 3.0 |
| Outer bowl | 157.8 × 120.8 | Estimated | 2 × (59.5 + 19.4), 2 × (41 + 19.4) |
| Roof extent | Four sides and corners, depth 0 to 19.4 | Estimated | Reflects reports of a four-sided roof covering "almost every seat" |
| Roof underside height | Front 20, back 17 | Estimated | Set to clear the last-row eye height and the scoreboard top at 19 |
| Highest point of the building | 21 | Estimated | Front roof height + thickness of 1 |

As a check of the outer shape, the model's octagonal ring has an area of about 8,570 m². Dividing the total floor area of 25,472 m² by it gives 2.97, which is consistent with 3 floors above ground. This is only a rough check because the floor area of each level is unknown.

The estimates for the roof and the auxiliary scoreboard conflict. The center of the scoreboard is about 17 m behind the corner front, where the roof underside is about 17.4 m high, but the top of the scoreboard is at 19 m. The app builds neither, so the conflict is left as is. Adding them to the model would require changing one of the two.

### Initial obstacle values

None of these is in the app. They were also worked out for the earlier model.

| ID | Kind | Center [x, y, z] | Size [x, y, z] | Status | Basis |
|---|---|---|---|---|---|
| `RAIL-E1` / `RAIL-W1` | Top bar of the front rail | [0, 2.46, ±40.8] | [98, 0.08, 0.08] | Estimated | First-row floor + 1.0 |
| `RAIL-N1` / `RAIL-S1` | Top bar of the front rail | [±59.3, 2.46, 0] | [0.08, 0.08, 61] | Estimated | Same as above |
| `RAIL-N3` | Top walkway fence (simplified to a solid panel) | [75.9, 11.77, 0] | [0.08, 1.10, 61] | Estimated | The fence and its obstruction are confirmed (8); the 1.1 height and the length are estimated. Only matters when the extra seats below are added |

To add the 50 extra N seats, put 25 seats each at depths 17.0 and 17.8 and raise the back row by 0.10. The 0.10 is confirmed (8) and the depths are estimated. The floor uses the walkway height of 11.22. In this layout the fence crosses the sight line to the goal at the N end, which matches the report. The total is then 12,074 seats.

### Match lighting

Researched on 2026-12-18. The fixture count, mounting height and illuminance of this stadium were not found.

| Item | Value | Status | Basis |
|---|---|---|---|
| Fixtures | Unknown | | No public source |
| Value used as horizontal illuminance | 1,200 lux | Estimated | Minimum average on the pitch in K League regulations (25). The real value may be higher |
| Light height | 20 m | Estimated | Height of the front roof underside above |
| Representative lights | Four at [±29.75, 20, ±41], equal | Estimated | At 1/4 and 3/4 of the full X width, before the corners are cut, along the front roof edge at X 59.5 and Z 41 |

## 5. Things that can block the view

| Element | Description | Status | Source |
|---|---|---|---|
| Fence at the top of the N stand | A steel fence right in front of the first row of extra away seats crosses the seated view. The back row is only about 10 cm higher, so a standing person in front blocks it | Confirmed | 8 |
| Front rails | No data on position or height was found | Estimated | - |
| Inner pillars | No source says they exist and none says they do not. They are not in the model | Estimated | - |
| Structural columns | Shaped like trees in a forest. Their effect on the view from seats is not described | Confirmed | 10 |
| Auxiliary scoreboard | 14 × 7 m, between the W and N stands. Its model position is centered at [66.3, 15.5, −47.8] | Size and area confirmed, coordinates estimated | 18 |
| Main scoreboard | Its size and position were not found. Only confirmed that it was hard to see from parts of the S and E stands | Confirmed | 18 |
| Standing spectators | Many away supporters stand | Confirmed | 8 |

The club announced that angle simulations during design reduced blind spots and that every seat meets FIFA standards (6, 14). This does not mean that nothing at all blocks the view.

## 6. Conflicts between sources and missing items

| Item | Conflict | Value used and why |
|---|---|---|
| Seats | 12,415 / 12,419. Seoul Shinmun writes that 12,172 seats sold out for the opening match (12) | 12,415 at opening and 12,419 as the current basis. Wikipedia gives 12,172 as the attendance at the opening match (3) |
| Current seats | Table seats were swapped in and added in 2024, after the 50 extra seats in 2023 | No later official total was found. The layout at opening is the basis for the model |
| Maximum of 15,000 | About 2,600 more than the seat count | Not used. The club's CEO said an extension of about 3,000 seats was kept in mind (5), so it may include that extension, but this was not confirmed |
| Reference for the 7 m | No article says where it is measured from. Calculating from 117 × 83 m gives 6.0 m and 7.5 m | 7.0 on all four sides. It lies between the two calculated values and the reports agree |
| W stand 700 / E stand about 3,000 | Used as is, about 8,700 seats remain for the N and S stands and corners. That is too many for the width behind the goals | Neither is used. Photos (26) show one level of seats in front of the main building in the W, and two levels in the E, N and S. The model has 1,640 seats in the W and 4,190 in the E, so the published numbers may cover only part of the seats |
| Total floor area | 25,472 / 25,261 m² | 25,472. Two sources from after completion agree |

Not found:
- Rows and seats by level and stand, angles, step heights and depths, first-row height and seat width
- Outer length and width, building footprint, building and roof height, roof depth
- Standing capacity, size and position of the main scoreboard, presence of inner pillars

Sources that could not be opened: the project page of the architects Mooyoung (무영건축), Daegu FC's official stadium page and Namuwiki. StadiumDB did not open on 2026-12-18 but did on 2026-12-22 (26). Access was refused or there was no response. Information found only there was not used for values. Asking Mooyoung or the City of Daegu would be the quickest way to settle the row counts and angles.

## 7. Sources

All were accessed on 2026-12-18 unless noted. Titles of Korean sources are translated, with the original in parentheses.

| No. | Title | Publisher | URL | Supports |
|---|---|---|---|---|
| 1 | New name Daegu iM Bank PARK, still "Daepak" for short (새 이름 대구iM뱅크PARK, 줄여서는 그대로 '대팍') | Daegu MBC | https://dgmbc.com/NewsArticle/625536 | 2025 name change |
| 2 | Daegu FC back in the top division after one season… city to add seats and replace the turf (대구FC 한 시즌 만에 1부 복귀…대구시, 홈구장 관람석 늘리고 잔디 바꾼다) | Sports Donga (Nate News) | https://m.news.nate.com/view/20261207n27796 | Name in December 2026, plan to extend the S standing area |
| 3 | Daegu iM Bank Park (대구iM뱅크파크) | Korean Wikipedia | https://ko.wikipedia.org/wiki/대구iM뱅크파크 | Address, name history, 117 × 83 m field, attendance at the opening match |
| 4 | Daegu FC's own home stadium "completed" (대구FC, 새 역사를 쓸 전용홈구장 '완공') | Mooye Shinmun | http://www.mooye.net/14573 | Completion date, 3 floors above ground, 25,472 m², 12,415 seats, 7 m |
| 5 | Three secrets of "Daepak": steep stands, aluminum floor, roof ('대팍'의 3가지 비밀, 가파른 경사·알루미늄 바닥·지붕) | Star News | https://www.starnewskorea.com/sports/2019/04/26/2019042315063258766 | Steep stands, 12,415, possible extension |
| 6 | Article on Daegu FC's stadium being 88% complete (대구FC 축구전용구장 공정률 88% 기사) | Goal.com | https://www.goal.com/kr/%EB%89%B4%EC%8A%A4/%EA%B3%B5%EC%A0%95%EB%A5%A0-88-%EB%8C%80%EA%B5%AC-%EC%B6%95%EA%B5%AC%EC%A0%84%EC%9A%A9%EA%B5%AC%EC%9E%A5-%EC%A2%8C%EC%84%9D%EB%8F%84-%EB%8C%80%EA%B5%ACfc-%EC%83%89%EA%B9%94%EB%A1%9C/1l36ylvl2vf8p1i6q9morxh3tz | 7 m, colors of levels 1 and 2, aluminum and steel. The 12,415 seats are from an article in the same outlet on 2019-03-08: https://www.goal.com/kr/%EB%89%B4%EC%8A%A4/%EC%A0%84%EC%9A%A9%EA%B5%AC%EC%9E%A5-%EC%8B%9C%EB%8C%80-%EC%97%B0-%EB%8C%80%EA%B5%ACfc-%EC%A0%84%EC%84%9D-%EB%A7%A4%EC%A7%84%EC%9C%BC%EB%A1%9C-%EC%B6%9C%EB%B0%9C/1rt7aw8atmo6m15irpzzze23fr |
| 7 | Daegu iM Bank PARK (대구iM뱅크PARK) | VisitKorea (Korea Tourism Organization) | https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=d942d8cd-389c-4d1c-9b23-7f3328ac8ba8 | 12,419 |
| 8 | A visit to the extended away seats at DGB Daegu Bank Park (좌석 추가한 DGB대구은행파크 원정석, 직접 가보니) | Sports-G | http://www.sports-g.com/news/articleView.html?idxno=203072 | 572 + 50 away seats, the fence and its obstruction, 12,419 seats |
| 9 | Forest Arena, Daegu's new landmark (대구 새 랜드마크, 포레스트 아레나) | Maeil Shinmun | https://www.imaeil.com/page/view/2018122717263935363 | 25,261 m², maximum of 15,000, 7 m |
| 10 | [Architecture that holds time] Daegu FC's DGB Daegu Bank Park ([최상대의 시간을 담은 건축] 대구FC 전용구장 'DGB 대구은행파크') | Yeongnam Ilbo | https://www.yeongnam.com/web/view.php?key=20190322.010400755490001 | 25,472 m², maximum of 15,000, structural columns |
| 11 | K League competition regulations (K리그 대회요강) | K League | https://www.kleague.com/about/competition.do | Recommended size of 105 × 68 m |
| 12 | Boom, boom, boom… 4D cheering fills "DPak" (쿵·쿵·쿵… '디팍' 가득 울린 4D 응원전) | Seoul Shinmun | https://www.seoul.co.kr/news/sport/soccer/2019/03/11/20190311026020 | 7 m, 12,172 seats sold out |
| 13 | Daegu FC gets its own stadium after 17 years (대구FC, 17년 만에 전용 구장 갖는다) | SBS | https://news.sbs.co.kr/news/endPage.do?news_id=N1005167249 | At least 7 m, roof extent, home supporters behind the goal |
| 14 | Daegu FC's new "Forest Arena" passes 88% completion (대구FC, 새 구장 '포레스트 아레나'...공정률 88% 돌파!) | Gukje News | http://www.gukjenews.com/news/articleView.html?idxno=1012668 | Levels 1 and 2, view simulations |
| 15 | Daegu FC stadium 98% complete… to finish next January (대구FC 전용구장 공정 98%...내년 1월 준공) | Hankook Ilbo | https://www.hankookilbo.com/news/article/201812061429348857 | 3 floors above ground, 25,261 m², roof on four sides |
| 16 | Daegu FC completes seat upgrades (대구FC, 대팍 좌석 업그레이드 완료) | Kyongbuk Ilbo | https://www.kyongbuk.co.kr/news/articleView.html?idxno=4002322 | E9 and E10 replacement, 222 table seats on the top third floor |
| 17 | Why DGB Daegu Bank Park is special (DGB대구은행파크가 특별한 이유) | GQ Korea | https://www.gqkorea.co.kr/2019/05/17/dgb%EB%8C%80%EA%B5%AC%EC%9D%80%ED%96%89%ED%8C%8C%ED%81%AC%EA%B0%80-%ED%8A%B9%EB%B3%84%ED%95%9C-%EC%9D%B4%EC%9C%A0/ | Roof on four sides, 7 m |
| 18 | Two scoreboards at "Daepak"… what changed in 2020? ('대팍'에 전광판 2개… 2020년 달라진 점은?) | Goal.com | https://www.goal.com/kr/%EB%89%B4%EC%8A%A4/%EB%8C%80%ED%8C%8D%EC%97%90-%EC%A0%84%EA%B4%91%ED%8C%90-2%EA%B0%9C-2020%EB%85%84-%EB%8B%AC%EB%9D%BC%EC%A7%84-%EC%A0%90%EC%9D%80/gw9tzzl4xfbm156g8oeurewvr | Size and position of the auxiliary scoreboard |
| 19 | Daegu FC introduces reserved seating at its new stadium (대구FC, 새 전용구장 지정석 시스템 도입) | Kyongbuk Ilbo | https://www.kyongbuk.co.kr/news/articleView.html?idxno=1054074 | 700 W seats, about 3,000 E seats, S standing area |
| 20 | Daegu FC to take 500 more standing spectators (대구FC 홈구장 스탠딩석 500명 더 받는다) | Kyongbuk Maeil | https://www.kbmaeil.com/article/20261207500735 | Plan to extend the S standing area, safety rails |
| 21 | Cheer for the World Cup at Daegu iM Bank PARK! (대구iM뱅크PARK에서 북중미월드컵 응원하세요!) | Financial News | https://www.fnnews.com/news/202606240738453217 | Sections N1 to N5 |
| 22 | Players don't mind but fans do… the neutral supporter seat dilemma (선수들은 괜찮다지만 관중은 싫어…중립응원석 딜레마) | Maeil Shinmun | https://www.imaeil.com/page/view/2026110311444237386 | Away and neutral supporter seats in the N stand |
| 23 | 5.2 Seating and Standing Areas | FIFA | https://publications.fifa.com/fr/football-stadiums-guidelines/technical-guideline/stadium-guidelines/seating-and-standing-areas | Row depth of 800 mm and seat pitch of 500 mm (recommended minimums) |
| 24 | SG01 Safe standing in seated areas | SGSA | https://sgsa.org.uk/wp-content/uploads/2024/01/SG01-Safe-standing-in-seated-areas-July-2022.pdf | UK limit of 35° for seated stands |
| 25 | K League competition regulations, Article 10 (lighting) (K리그 대회요강 제10조(조명장치)) | K League | https://www.kleague.com/about/competition.do | Average of at least 1,200 lux on the pitch. A league rule, not a measurement of this stadium. Viewed on 2026-12-18 |
| 26 | Daegu iM Bank Park, text and photos by Grzegorz Kaliciak | StadiumDB | https://stadiumdb.com/stadiums/kor/daegu_forest_arena | Layout of the stands by level, corner shape. 12,419 seats, safe standing in the south. Viewed on 2026-12-22 |

## Photo comparison

First compared on 2026-12-22, when the W stand and one corner did not match. The model was then revised with the photos as a reference and compared again on the same day. Values read from the photos are marked as estimated. The photos are not stored in this repository.

Photos: [1](https://commons.wikimedia.org/wiki/File:Daegu_DGB_Bank_Park_2019.jpg) on Wikimedia Commons, taken in 2019, and the aerial photos in source 26, taken in 2022.

| Part | Photo | Model | Match |
|---|---|---|---|
| Distance to the pitch | Stands start close to the lines | Same | Yes |
| W stand | One level, with the main building behind it | One level, without the building | Yes |
| NW and SW corners | Open, without seats | Same | Yes |
| NE and SE corners | Seats on the upper level only | Same | Yes |
| N and S stands | One steep block, sky blue below and navy above, with small gaps for entrances | Two levels with a 2 m walkway all along | Partly |
| Roof, main building, scoreboards | Present | Left out | No |
