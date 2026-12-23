import { useEffect, useMemo, useRef, useState } from 'react'
import { localStadium } from './data/localStadium'
import { countryOf, groupByCountry } from './domain/countries'
import { documentUrl, REPOSITORY_URL } from './domain/repository'
import type { Framing, ScreenView } from './domain/scoreboard'
import { sectionMap } from './domain/sectionMap'
import { announceReport, type SeatReport } from './domain/seatReport'
import type { Seat, StadiumSpec } from './domain/types'
import { formatViewState, parseViewState } from './domain/viewState'
import { SEAT_FOV_RANGE } from './scene/camera'
import { createViewer, type Viewer } from './scene/viewer'
import { EnvironmentPicker } from './ui/EnvironmentPicker'
import { GitHubIcon } from './ui/GitHubIcon'
import { SeatPanel } from './ui/SeatPanel'
import { SeatPicker } from './ui/SeatPicker'

const STADIUMS = localStadium.list()
const COUNTRIES = groupByCountry(STADIUMS)
const STADIUM_IDS = STADIUMS.map(({ id }) => id)
const readAddress = () => parseViewState(window.location.search, STADIUM_IDS)

export function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Viewer | null>(null)
  const pickerButtonRef = useRef<HTMLButtonElement>(null)
  const [initial] = useState(readAddress)
  const [stadiumId, setStadiumId] = useState(initial.stadiumId)
  const [loaded, setLoaded] = useState<{ spec: StadiumSpec; seats: Seat[] } | null>(null)
  // Seats of the previous venue must not be selectable while a new venue loads.
  const stadium = loaded?.spec.id === stadiumId ? loaded : null
  const [error, setError] = useState<string | null>(null)
  // A seat ID means the view from that seat; null means the overview.
  const [selectedId, setSelectedId] = useState(initial.seatId)
  const [conditions, setConditions] = useState(initial.conditions)
  const [sight, setSight] = useState<{
    report: SeatReport
    screen: ScreenView | null
  } | null>(null)
  const [framing, setFraming] = useState<Framing>('full')
  // Taken from the venue, so an address or the back button can never leave the two apart.
  const country = countryOf(STADIUMS, stadiumId)
  const map = useMemo(() => stadium && sectionMap(stadium.spec), [stadium])
  const selected = stadium?.seats.find((seat) => seat.id === selectedId) ?? null
  const missingSeat = stadium !== null && selectedId !== null && !selected

  // Apply the address restored by the back and forward buttons.
  useEffect(() => {
    const restore = () => {
      const view = readAddress()
      setStadiumId(view.stadiumId)
      setSelectedId(view.seatId)
      setConditions(view.conditions)
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  // A new venue or seat adds a history entry; a time or weather change only edits the current one.
  useEffect(() => {
    const before = readAddress()
    const search = formatViewState({ stadiumId, seatId: selectedId, conditions }, STADIUM_IDS)
    if (formatViewState(before, STADIUM_IDS) === search) return
    const moved = before.stadiumId !== stadiumId || before.seatId !== selectedId
    const url = window.location.pathname + search + window.location.hash
    window.history[moved ? 'pushState' : 'replaceState'](null, '', url)
  }, [stadiumId, selectedId, conditions])

  useEffect(() => {
    let active = true
    // Not cleared when only the seat changes, because a failed 3D view stays failed.
    setError(null)
    localStadium.load(stadiumId).then(
      (next) => active && setLoaded(next),
      (reason: unknown) => {
        if (!active) return
        setLoaded(null)
        setError(`Could not load the venue. ${reason}`)
      },
    )
    return () => {
      active = false
    }
  }, [stadiumId])

  useEffect(() => {
    if (!stadium || !containerRef.current) return
    try {
      viewerRef.current = createViewer(containerRef.current, stadium, setSelectedId)
    } catch (reason) {
      setError(`Could not open the 3D view. Check that your browser supports WebGL 2. ${reason}`)
      return
    }
    return () => {
      viewerRef.current?.dispose()
      viewerRef.current = null
    }
  }, [stadium])

  // A rebuilt scene starts with the default conditions, so send them when the venue changes too.
  useEffect(() => {
    viewerRef.current?.setEnvironment(conditions)
  }, [stadium, conditions])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return
    if (!selected) {
      viewer.exitSeat()
      return
    }
    viewer.enterSeat(selected)
    setSight({
      report: viewer.inspect(selected),
      screen: viewer.viewScreen(selected),
    })
  }, [selected])

  // Apply the chosen framing to the new screens when a venue is reopened.
  useEffect(() => viewerRef.current?.showFraming(framing), [framing, stadium])

  const openStadium = (id: string) => {
    setSelectedId(null)
    setStadiumId(id)
  }

  const exitSeat = () => {
    setSelectedId(null)
    // The pressed button disappears with the panel, so move focus to the form.
    pickerButtonRef.current?.focus()
  }

  // The address bar may hold values unrelated to the app, so build the shared URL from the view state only.
  const { origin, pathname } = window.location
  const shareUrl =
    origin + pathname + formatViewState({ stadiumId, seatId: selectedId, conditions }, STADIUM_IDS)

  // Use the verdict only when the ID matches, so the previous seat's never shows even briefly.
  const current = selected && sight?.report.seat.id === selected.id ? sight : null

  return (
    <main>
      <div
        className="viewer"
        ref={containerRef}
        role="img"
        aria-label="3D stadium. The seat form selects the same seats."
      />
      <p className="visually-hidden" role="status" aria-label="View verdict">
        {current && announceReport(current.report)}
      </p>
      <aside className="sidebar">
        <header>
          <h1>Open Stadium View</h1>
          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Source code on GitHub"
            title="Source code on GitHub"
          >
            <GitHubIcon />
          </a>
        </header>
        {error && <p role="alert">{error}</p>}
        {missingSeat && (
          <p role="alert">Seat {selectedId} from the address does not exist in this venue model.</p>
        )}
        <label>
          Country
          <select
            value={country ?? ''}
            onChange={(event) => {
              const group = COUNTRIES.find((entry) => entry.country === event.target.value)
              if (group) openStadium(group.venues[0].id)
            }}
          >
            {country === null && (
              <option value="" disabled>
                Choose a country
              </option>
            )}
            {COUNTRIES.map((group) => (
              <option key={group.country}>{group.country}</option>
            ))}
          </select>
        </label>
        <label>
          Venue
          <select value={stadiumId} onChange={(event) => openStadium(event.target.value)}>
            {!STADIUM_IDS.includes(stadiumId) && (
              <option value={stadiumId} disabled>
                Unknown venue
              </option>
            )}
            {COUNTRIES.find((group) => group.country === country)?.venues.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {stadium && (
          <p className="hint">
            {stadium.spec.note}
            {stadium.spec.research && (
              <>
                {' '}
                <a href={documentUrl(stadium.spec.research)} target="_blank" rel="noreferrer">
                  Sources
                </a>
              </>
            )}
          </p>
        )}
        {stadium && !error && (
          <EnvironmentPicker
            conditions={conditions}
            lighting={stadium.spec.lighting}
            onChange={setConditions}
          />
        )}
        {stadium && map && !error && (
          <SeatPicker
            key={stadium.spec.id}
            seats={stadium.seats}
            map={map}
            selected={selected}
            onSelect={setSelectedId}
            submitRef={pickerButtonRef}
          />
        )}
        {selected && current && (
          <SeatPanel
            key={selected.id}
            seat={selected}
            report={current.report}
            shareUrl={shareUrl}
            screen={current.screen}
            framing={framing}
            fovRange={SEAT_FOV_RANGE}
            onLook={(targetId) => viewerRef.current?.lookAt(targetId)}
            onLookScreen={() => viewerRef.current?.lookAtScreen(selected)}
            onFramingChange={setFraming}
            onFovChange={(fov) => viewerRef.current?.setFov(fov)}
            onExit={exitSeat}
          />
        )}
        {!selected && !error && (
          <p className="hint">Drag to rotate, scroll to zoom, then click a seat.</p>
        )}
        <p className="hint">
          <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
            Source code on GitHub
          </a>
        </p>
      </aside>
    </main>
  )
}
