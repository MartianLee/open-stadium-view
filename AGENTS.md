# Agent guide

This web app uses simplified models to show the view from stadium seats. Before changing code, read and follow the working rules in [CLAUDE.md](CLAUDE.md). The same rules apply to agents other than Claude. The coordinate system, data formats and verdict rules are in [docs/design.md](docs/design.md).

Write code comments, documents, interface text and commit messages in English.

## Looking up seats

You can look up seats without a browser. Run `npm ci` first.

```bash
node scripts/seat.mjs list
node scripts/seat.mjs list chase-center
node scripts/seat.mjs oval-A-1-6 oval-E-1-6 --json
```

- A seat ID is `venue-section-row-seat`. Section names come from the model and differ from those on real tickets. If the user names a section from a ticket, do not guess a matching model section. Tell them about the difference.
- An unknown seat returns an error and exit code 1. Do not answer with a nearby seat instead.
- To let a person check the view, append the `address` from the result to the app URL, for example `https://martianlee.github.io/open-stadium-view/?stadium=oval&seat=oval-A-1-6` for the public demo or `http://localhost:5173/?stadium=oval&seat=oval-A-1-6` for a local server. You can also add `time` (day, evening, night), `weather` (clear, cloudy, rain, fog) and `crowd` (30, 50, 80, full).
- In a browser, opening a seat puts the verdict and its limits in the `role="status"` element named "View verdict". The text from "Copy result" also has the distances, research document and address.

## Relaying results

- Along with the verdict, say that it is an estimate and pass on the limits in `limits`.
- `clear` (No obstruction) means the obstacles in the model do not block the three points. Do not say the view is completely open.
- `no-obstacles` (No obstacles to check) means the model has no obstacles, so the answer is unknown. Do not reword it as an unobstructed view.
- If asked where a real venue's values come from, use the document in `stadium.research`, which gives the sources and marks each value as confirmed, calculated or estimated.
- Every seat in a real venue currently gets the same verdict. Do not call one seat better than another based on the verdict alone.
- `fieldHidden` is the share of the field, from 0 to 1, that the stands and other parts of the model hide. It is an estimate from 600 points, apart from the verdict. 0 means less than 1% in the model, not a free view in the real venue. It leaves out people in front.
- This repository has no prices, availability or seat ratings.

## Checks after a change

| Command | What it checks |
| --- | --- |
| `npm test` | Coordinates, verdicts, lighting, addresses and the lookup command |
| `npm run build` | Types and the build |
| `npm run dev` | The app in a browser |

## Adding a venue

1. Research public sources and write `docs/venues/<venue ID>.md`, giving each value's source and whether it is confirmed, calculated or estimated. Rule 3 in CLAUDE.md lists the sources you must not use.
2. In `tests/<venue>.test.ts`, call the shared checks in `tests/describeVenue.ts` with the confirmed seat count and the allowed error.
3. Create a `StadiumSpec` in `src/data/<venue>.ts`. Set `country` to the English country name, `research` to the path of the document from step 1 and `note` to the limits shown in the app. Leave out obstacles whose size or position has no source.
4. Register it in the list in `src/data/localStadium.ts` and add it to the venue table in README.md.
5. Run the checks above, then look at the front and back rows and the section map in a browser.
