# Open Stadium View

A web app that shows the eye-level view from a stadium seat and checks whether obstacles block key points. It includes a fictional stadium and simplified models of real venues built from public information. The real-venue models are not survey drawings, and this project is not affiliated with those venues or their clubs.

**[Open the demo](https://martianlee.github.io/open-stadium-view/)** in a browser that supports WebGL 2.

## Install and run

You need Node.js 22.12 or later in the 22 line, version 24, or version 26 or later.

```bash
npm ci
npm run dev
```

Open the address shown in the terminal (`http://localhost:5173` by default) in a browser that supports WebGL 2.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Tests coordinates, camera, lighting and view checks |
| `npm run build` | Type-checks, then builds into `dist/` |

## How to use

1. Choose a country, then a venue in that country. Choosing a country opens its first venue. The made-up stadium is under "Fictional".
2. In the overview, drag to rotate, scroll to zoom, then click a seat. You can also pick a section, row and seat in the form and press "View from seat". "Choose section on map" lets you pick a section on a map seen from above, which you can zoom.
   In a seat, "Previous seat" and "Next seat" move along the row, and "Copy link" copies the address of the view.
   "Seats taken by people" fills the other seats: empty, 30%, 50%, 80% or full. It shows which key points a person in front hides and how much of the field only people hide, not what stands, fences or boards hide anyway.
3. Check the verdict from the seat. You can look at the center or the target at either end (such as a goal, hoop or home plate) and set the field of view from 35° to 90°. The card also tells how much of the field the stands and other parts of the model hide.
4. Change "Time" and "Weather" to compare the same seat by day, in the evening and at night, and in clear, cloudy, rainy and foggy weather. Bell Centre, Chase Center, Gocheok Sky Dome, KSPO Dome, Madison Square Garden and Ryōgoku Kokugikan are indoors, so they always use game lighting.
5. At Bell Centre, Chase Center and Madison Square Garden, "Look at scoreboard" turns to the center scoreboard so you can compare the player on the screen with players on the court. Choose a full-body or close-up framing.
6. "Back to overview" returns to the overview you left.

## Links and AI

- Choosing a seat changes the address. Opening that address shows the same venue, seat, time, weather and share of taken seats. Player placement and look direction are not included.
- "Copy result" copies the verdict, the hidden share of the field, distances, limits, research document and address as text. You can paste results for several seats into the AI you use and ask it to compare them. The app does not send anything anywhere. GitHub Pages hosts the demo, so GitHub receives normal page requests, including the address you open.
- You can look up verdicts without a browser. The command uses the same code as the app.

```bash
node scripts/seat.mjs oval-A-1-6 oval-E-1-6
```

`list` shows venues and sections, and `--json` prints a format for programs. Guidance for AI agents is in [AGENTS.md](AGENTS.md).

## Where the venue models come from

| Venue | Basis |
| --- | --- |
| Fictional Oval Stadium | Made-up dimensions for demonstrating verdicts |
| Seoul World Cup Stadium | [Research document](docs/venues/seoul-world-cup.md) |
| Daegu iM Bank Park | [Research document](docs/venues/daegu-im-bank-park.md) |
| Jamsil Baseball Stadium (baseball) | [Research document](docs/venues/jamsil-baseball.md) |
| Gocheok Sky Dome (baseball) | [Research document](docs/venues/gocheok-sky-dome.md) |
| KSPO Dome, the Olympic Gymnastics Arena (handball) | [Research document](docs/venues/kspo-dome.md) |
| Allianz Arena | [Research document](docs/venues/allianz-arena.md) |
| Tottenham Hotspur Stadium | [Research document](docs/venues/tottenham-hotspur.md) |
| Wembley Stadium | [Research document](docs/venues/wembley.md) |
| Anfield | [Research document](docs/venues/anfield.md) |
| Principality Stadium (rugby) | [Research document](docs/venues/principality-stadium.md) |
| Chase Center (basketball) | [Research document](docs/venues/chase-center.md) |
| Arthur Ashe Stadium (tennis) | [Research document](docs/venues/arthur-ashe.md) |
| Michigan Stadium (American football) | [Research document](docs/venues/michigan-stadium.md) |
| Melbourne Cricket Ground (cricket) | [Research document](docs/venues/mcg.md) |
| Narendra Modi Stadium (cricket) | [Research document](docs/venues/narendra-modi-stadium.md) |
| Bell Centre (ice hockey) | [Research document](docs/venues/bell-centre.md) |
| Ryōgoku Kokugikan (sumo) | [Research document](docs/venues/ryogoku-kokugikan.md) |
| Wimbledon Centre Court (tennis) | [Research document](docs/venues/centre-court.md) |
| Madison Square Garden (basketball) | [Research document](docs/venues/madison-square-garden.md) |
| Lambeau Field (American football) | [Research document](docs/venues/lambeau-field.md) |
| Dodger Stadium (baseball) | [Research document](docs/venues/dodger-stadium.md) |
| Eden Gardens (cricket) | [Research document](docs/venues/eden-gardens.md) |
| Stade de France (rugby) | [Research document](docs/venues/stade-de-france.md) |
| Santiago Bernabéu | [Research document](docs/venues/bernabeu.md) |
| Maracanã | [Research document](docs/venues/maracana.md) |
| Estadio Azteca | [Research document](docs/venues/estadio-azteca.md) |
| FNB Stadium | [Research document](docs/venues/fnb-stadium.md) |
| Fenway Park (baseball) | [Research document](docs/venues/fenway-park.md) |
| Hanshin Koshien Stadium (baseball) | [Research document](docs/venues/koshien.md) |
| Lord's Cricket Ground (cricket) | [Research document](docs/venues/lords.md) |
| Twickenham (rugby) | [Research document](docs/venues/twickenham.md) |
| Court Philippe-Chatrier (tennis) | [Research document](docs/venues/court-philippe-chatrier.md) |
| Rod Laver Arena (tennis) | [Research document](docs/venues/rod-laver-arena.md) |
| Rose Bowl (American football) | [Research document](docs/venues/rose-bowl.md) |
| Lanxess Arena (handball) | [Research document](docs/venues/lanxess-arena.md) |
| San Siro | [Research document](docs/venues/san-siro.md) |
| Signal Iduna Park | [Research document](docs/venues/signal-iduna-park.md) |
| Wrigley Field (baseball) | [Research document](docs/venues/wrigley-field.md) |
| Tokyo Dome (baseball) | [Research document](docs/venues/tokyo-dome.md) |
| Eden Park (rugby) | [Research document](docs/venues/eden-park.md) |
| Sydney Cricket Ground (cricket) | [Research document](docs/venues/sydney-cricket-ground.md) |
| Indian Wells Tennis Garden, Stadium 1 (tennis) | [Research document](docs/venues/indian-wells.md) |
| Crypto.com Arena (basketball) | [Research document](docs/venues/crypto-com-arena.md) |
| Scotiabank Arena (ice hockey) | [Research document](docs/venues/scotiabank-arena.md) |
| Arrowhead Stadium (American football) | [Research document](docs/venues/arrowhead-stadium.md) |
| Old Trafford | [Research document](docs/venues/old-trafford.md) |
| La Bombonera | [Research document](docs/venues/la-bombonera.md) |

- The research documents mark each value as confirmed, calculated or estimated and list the sources. Many values that decide the view, such as row counts, stand angles and step heights, are estimates.
- Section names come from the models and differ from those on real tickets.
- The project does not use ticket sellers' seating charts, or live booking and price data. Photos serve only to check or correct the layout of some venues. Values read from them are marked as estimates, and the photos are not stored here.

## Reproduce the verdicts

Choose "Fictional Oval Stadium" and pick these seats in the form to see three results.

| Section | Row | Seat | Result |
| --- | --- | --- | --- |
| A | 1 | 6 | Partly obstructed, center blocked by rail R1 |
| A | 8 | 6 | Partly obstructed, center blocked by pillar P1 |
| E | 1 | 6 | No obstruction |

## Limits of the verdicts

- The check covers only straight lines from the eye to three points: the center of the field and two key points of the sport (the middle of the goal in football, the center of the rim in basketball, the middle of the baseline in tennis, the crossbar in American football and rugby, the goal in handball and ice hockey, the edge of the ring in sumo, the wicket in cricket, home plate and center field in baseball). "No obstruction" can appear even when something else is hidden.
- The Seoul World Cup Stadium, Daegu iM Bank Park, Jamsil Baseball Stadium, Gocheok Sky Dome, KSPO Dome, Tottenham Hotspur Stadium, Wembley Stadium, Anfield, Principality Stadium, Arthur Ashe Stadium, Melbourne Cricket Ground, Narendra Modi Stadium, Ryōgoku Kokugikan, Wimbledon Centre Court, Lambeau Field, Dodger Stadium, Eden Gardens, Stade de France, Santiago Bernabéu, Maracanã, Estadio Azteca, FNB Stadium, Fenway Park, Hanshin Koshien Stadium, Lord's Cricket Ground, Twickenham, Court Philippe-Chatrier, Rod Laver Arena, Rose Bowl, Lanxess Arena, San Siro, Signal Iduna Park, Wrigley Field, Tokyo Dome, Eden Park, Sydney Cricket Ground, Indian Wells Tennis Garden, Scotiabank Arena, Arrowhead Stadium, Old Trafford and La Bombonera models have no obstacles, because we could not confirm both the size and the position of any. For the auxiliary scoreboard in Daegu, only the size and rough area are confirmed. Fenway Park, Hanshin Koshien Stadium and Wrigley Field really have pillars that block the view from some seats. These venues therefore show "No obstacles to check" instead of "No obstruction".
- Only the rails, pillars and scoreboards in a model count as obstacles. Allianz Arena, Bell Centre, Chase Center, Crypto.com Arena, Madison Square Garden and Michigan Stadium include only scoreboards whose size is backed by a source, and their positions are partly estimated. "No obstruction" does not mean that nothing blocks the view in the real venue. The verdict does not check people in front, seats, stands, fences or boards.
- The hidden share of the field is measured apart from the verdict, on 600 points spread over the field. It counts stands, fences, boards and obstacles of the model, but not seats, people, roofs or anything else missing from the model.
- The people in the seats are made up. Their size is an assumed average, everyone sits upright and still, and who sits where follows from the seat IDs, not from real sales. What they hide is reported apart from the verdict and never changes it.
- On 2026-12-22, 13 venues were compared by eye with public photos: every real venue except Chase Center, Melbourne Cricket Ground, Michigan Stadium and Seoul World Cup Stadium. The layout of the stands matches, after Arthur Ashe Stadium and Daegu iM Bank Park were corrected. Roofs and scoreboards are mostly missing, and few photos of KSPO Dome were available. The research documents list the differences. The ten venues added on 2026-12-23 were compared in the same way, but only a dark photo of FNB Stadium and a photo of Madison Square Garden from before its rebuild were available. The ten venues added on 2026-12-24 were compared in the same way, with a single, older photo of Lanxess Arena. The ten after them, added on the same day, were compared too, but the photos of Scotiabank Arena were old, and those of Crypto.com Arena show an older scoreboard.
- The players on the field are figures for judging distance and size. Their 1.8 m height is an assumption, and their positions are random each time a venue is opened. A player in front of a point does not change the verdict.
- Time and weather are only for comparing brightness and contrast. The sun's height, fog density and plan positions of lights are assumptions or estimates, and shadows and roofs are not drawn. Poor visibility in fog does not change the verdict.
- At night, match lighting is matched to each venue's average illuminance. Sky light and materials add to it, so on-screen brightness is not exactly proportional. Seoul uses a published measurement, Allianz Arena a published main-camera value, Daegu the K League minimum, and Michigan Stadium the manufacturer's figure. No figure was found for Arthur Ashe Stadium, the Melbourne Cricket Ground, Narendra Modi Stadium, Jamsil Baseball Stadium, Lambeau Field, Dodger Stadium, Eden Gardens, Fenway Park, Hanshin Koshien Stadium, Lord's Cricket Ground, Court Philippe-Chatrier, Rod Laver Arena, the Rose Bowl, Wrigley Field, the Sydney Cricket Ground, Indian Wells Tennis Garden or Arrowhead Stadium, so they borrow Michigan's. None was found for the football and rugby stadiums in the United Kingdom either, so they use the UEFA minimum for the top stadium category, as do Stade de France, Santiago Bernabéu, Maracanã, Estadio Azteca, FNB Stadium, San Siro, Signal Iduna Park, Eden Park and La Bombonera. Wimbledon Centre Court uses the 3,000 lux that the maker of its 2009 lights gave, and Madison Square Garden, Crypto.com Arena and Scotiabank Arena borrow the court brightness of Chase Center. Tokyo Dome borrows the brightness of Gocheok Sky Dome. Lanxess Arena uses the estimate made for KSPO Dome.
- KSPO Dome is shown with a handball court, not a concert stage. Its brightness is an estimate.
- Gocheok Sky Dome uses the 3,000 lux the city published for the infield. The brightness of its stands and all brightness values of Bell Centre and Ryōgoku Kokugikan are estimates.
- Signal Iduna Park is shown for a league match. The standing places of its south stand are drawn as seats, and the people in them sit, so what they hide is not right for a standing crowd. The same goes for the standing places of La Bombonera.
- Narendra Modi Stadium has 110,144 seats in the model, close to the 110,000 its engineers give. The often quoted 132,000 is its extended capacity.
- Chase Center is indoors, so the court and seating are lit separately from the ceiling. Public documents confirm this method and the height of the ceiling grid. That the lights hang at that height, and the brightness of the two zones, are estimates.
- Players on the scoreboard are still images of the same figure. The share of the screen they fill (80% for a full body, 90% for an upper body) is an assumption, and the scoreboard's height and depth are estimates, so the angles and ratios shown are estimates too. The screens are not part of the verdict. The real scoreboard at Chase Center has inner screens for courtside seats. They are not in the model, so only the outer screens are compared.
- The current look direction and field of view do not affect the verdict.
- Every seat in a real venue currently gets the same verdict: "No obstruction" at Allianz Arena, Bell Centre, Chase Center, Crypto.com Arena, Madison Square Garden and Michigan Stadium, and "No obstacles to check" at the others. Verdicts cannot rank seats. The hidden share of the field differs noticeably between seats only at the two ice rinks (Bell Centre and Scotiabank Arena), the seven ballparks (Dodger Stadium, Fenway Park, Gocheok Sky Dome, Hanshin Koshien Stadium, Jamsil Baseball Stadium, Tokyo Dome and Wrigley Field) and in the boxes of La Bombonera. At the other real venues it was below 1% at nearly every seat tried, with a few corner seats of up to about 3% at Tottenham Hotspur Stadium and the Melbourne Cricket Ground, and three seats of up to about 11% beside other stands at the Sydney Cricket Ground. That does not mean that their real seats have a free view. The Chase Center result depends on an estimated scoreboard bottom height of 12 m. At 10 m, 574 upper seats would be blocked.
- In the Fictional Oval Stadium, obstacles stand only in front of section A, so just 22 of 1,408 seats are obstructed.
- Every result is an estimate from a simplified model and does not guarantee the view from a real seat.

## Folders

| Path | Contents |
| --- | --- |
| `src/domain/` | Data types, seat generation, section map, verdict report, address, time and weather |
| `src/data/` | Parameters for each venue and the local data source |
| `src/scene/` | Three.js scene, camera, lighting, seat picking and view check |
| `src/ui/` | Time, weather and seat forms, and the information panel |
| `tests/` | Tests for coordinates, camera and view checks |
| [docs/design.md](docs/design.md) | Coordinate system, data contract, camera and verdict rules |
| [docs/venues/](docs/venues/) | Research documents and sources for real venues |
| [Ticket queue](docs/superpowers/plans/2026-12-16-stadium-view.md) | Implementation tickets and verification records |
| `scripts/` | Seat lookup and the next ticket |
| [AGENTS.md](AGENTS.md) | How AI agents use and contribute to this project |
| [CLAUDE.md](CLAUDE.md) | Working rules for every agent |

`node scripts/next.mjs` shows the next open ticket in the queue. With `--run`, it runs that ticket in your installed Claude Code, which uses your own account's quota.

## Deploy the demo

Every push to `main` runs the tests and the build, then publishes `dist/` to GitHub Pages ([workflow](.github/workflows/pages.yml)). In a fork, first set Settings → Pages → Source to "GitHub Actions".

## License

[MIT](LICENSE)
