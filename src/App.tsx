import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { localStadium } from './data/localStadium'
import { countryOf, groupByCountry } from './domain/countries'
import { neighborSeats } from './domain/neighborSeats'
import { documentUrl, REPOSITORY_URL } from './domain/repository'
import { type CrowdReport, describeCrowd } from './domain/crowdReport'
import type { Framing, ScreenView } from './domain/scoreboard'
import { sectionMap } from './domain/sectionMap'
import { announceReport, type SeatReport } from './domain/seatReport'
import type { Seat, StadiumSpec } from './domain/types'
import { formatViewState, parseViewState } from './domain/viewState'
import { SEAT_FOV_RANGE } from './scene/camera'
import { createViewer, type Viewer } from './scene/viewer'
import { EnvironmentPicker } from './ui/EnvironmentPicker'
import { GitHubIcon } from './ui/GitHubIcon'
import { type Look, SeatPanel } from './ui/SeatPanel'
import { SeatPicker } from './ui/SeatPicker'

const STADIUMS = localStadium.list()
const COUNTRIES = groupByCountry(STADIUMS)
const STADIUM_IDS = STADIUMS.map(({ id }) => id)
const DEFAULT_LOOK: Look = { at: 'center', fov: null }
const MISS_MESSAGE_MS = 5000
const readAddress = () => parseViewState(window.location.search, STADIUM_IDS)

export function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Viewer | null>(null)
  const sidebarRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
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
  const [occupancy, setOccupancy] = useState(initial.occupancy)
  const [crowd, setCrowd] = useState<CrowdReport | null>(null)
  const [sight, setSight] = useState<{
    report: SeatReport
    screen: ScreenView | null
  } | null>(null)
  const [look, setLook] = useState(DEFAULT_LOOK)
  const [framing, setFraming] = useState<Framing>('full')
  // Whether the seat form is unfolded in the view from a seat. The overview always shows it.
  const [changing, setChanging] = useState(false)
  // Clicks in the 3D view that hit no seat. A count, so that each one restarts the message.
  const [misses, setMisses] = useState(0)
  // Taken from the venue, so an address or the back button can never leave the two apart.
  const country = countryOf(STADIUMS, stadiumId)
  const map = useMemo(() => stadium && sectionMap(stadium.spec), [stadium])
  // A venue can have 110,000 seats, so look the seat up only when it changes.
  const selected = useMemo(
    () => stadium?.seats.find((seat) => seat.id === selectedId) ?? null,
    [stadium, selectedId],
  )
  const neighbors = useMemo(
    () => stadium && selected && neighborSeats(stadium.seats, selected),
    [stadium, selected],
  )
  const missingSeat = stadium !== null && selectedId !== null && !selected

  /** Every way to change the view except stepping along a row starts from the default look and the top of the panel. */
  const arrive = (change: () => void) => {
    const focused = document.activeElement
    // Update the page right away, so the focus can move to something that is already there.
    flushSync(() => {
      change()
      setLook(DEFAULT_LOOK)
      setChanging(false)
      setMisses(0)
    })
    sidebarRef.current?.scrollTo(0, 0)
    // The control that was used may have been removed or folded away.
    if (focused && !focused.checkVisibility()) {
      const next = titleRef.current ?? pickerButtonRef.current
      next?.focus()
    }
  }

  // Apply the address restored by the back and forward buttons.
  useEffect(() => {
    const restore = () => {
      const view = readAddress()
      arrive(() => {
        setStadiumId(view.stadiumId)
        setSelectedId(view.seatId)
        setConditions(view.conditions)
        setOccupancy(view.occupancy)
      })
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  // A new venue or seat adds a history entry; a change of time, weather or occupancy only edits the current one.
  useEffect(() => {
    const before = readAddress()
    const view = { stadiumId, seatId: selectedId, conditions, occupancy }
    const search = formatViewState(view, STADIUM_IDS)
    if (formatViewState(before, STADIUM_IDS) === search) return
    const moved = before.stadiumId !== stadiumId || before.seatId !== selectedId
    const url = window.location.pathname + search + window.location.hash
    window.history[moved ? 'pushState' : 'replaceState'](null, '', url)
  }, [stadiumId, selectedId, conditions, occupancy])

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

  // Everything that drives the viewer runs before the browser paints. Otherwise the panel would show
  // one frame without a verdict, and the buttons below it would jump on every step.
  useLayoutEffect(() => {
    if (!stadium || !containerRef.current) return
    try {
      viewerRef.current = createViewer(containerRef.current, stadium, (id) => {
        if (id) enterSeat(id)
        else setMisses((count) => count + 1)
      })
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
  useLayoutEffect(() => {
    viewerRef.current?.setEnvironment(conditions)
  }, [stadium, conditions])

  useLayoutEffect(() => {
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

  useLayoutEffect(() => {
    if (selected) setCrowd(viewerRef.current?.showCrowd(selected, occupancy) ?? null)
  }, [selected, occupancy])

  // Runs after the seat is entered, so a look kept while stepping replaces the seat's default.
  useLayoutEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || !selected) return
    if (look.at === 'scoreboard') viewer.lookAtScreen(selected)
    else viewer.lookAt(look.at)
    viewer.setFov(look.fov ?? selected.fov)
  }, [selected, look])

  useEffect(() => {
    if (!misses) return
    const timer = setTimeout(() => setMisses(0), MISS_MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [misses])

  // Apply the chosen framing to the new screens when a venue is reopened.
  useLayoutEffect(() => viewerRef.current?.showFraming(framing), [framing, stadium])

  const openStadium = (id: string) =>
    arrive(() => {
      setSelectedId(null)
      setStadiumId(id)
    })

  const enterSeat = (id: string) => arrive(() => setSelectedId(id))

  const exitSeat = () => {
    arrive(() => setSelectedId(null))
    pickerButtonRef.current?.focus()
  }

  // The address bar may hold values unrelated to the app, so build the shared URL from the view state only.
  const { origin, pathname } = window.location
  const shareUrl =
    origin +
    pathname +
    formatViewState({ stadiumId, seatId: selectedId, conditions, occupancy }, STADIUM_IDS)

  // Use the verdict only when the ID matches, so the previous seat's never shows even briefly.
  const current = selected && sight?.report.seat.id === selected.id ? sight : null
  const currentCrowd =
    selected && crowd?.seatId === selected.id && crowd.occupancy === occupancy ? crowd : null

  return (
    <main>
      <div className="stage" aria-busy={!stadium && !error}>
        <div
          className="viewer"
          ref={containerRef}
          role="img"
          aria-label="3D stadium. The seat form selects the same seats."
        />
        <p className="notice" role="status">
          {!stadium && !error && 'Loading venue…'}
          {misses > 0 && 'No seat there. Zoom in or use the seat form.'}
        </p>
      </div>
      <p className="visually-hidden" role="status" aria-label="View verdict">
        {current && announceReport(current.report)}
      </p>
      {/* Separate, so that changing the occupancy does not read the whole verdict again. */}
      <p className="visually-hidden" role="status" aria-label="People in seats">
        {currentCrowd && describeCrowd(currentCrowd).join(' ')}
      </p>
      <aside className="sidebar" ref={sidebarRef}>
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
          <>
            <p role="alert">
              Seat {selectedId} from the address does not exist in this venue model.
            </p>
            <button type="button" onClick={exitSeat}>
              Back to overview
            </button>
          </>
        )}
        {stadium && selected && neighbors && (
          <SeatPanel
            venue={stadium.spec.name}
            seat={selected}
            neighbors={neighbors}
            sight={current}
            shareUrl={shareUrl}
            occupancy={occupancy}
            crowd={currentCrowd}
            look={look}
            framing={framing}
            fovRange={SEAT_FOV_RANGE}
            titleRef={titleRef}
            onLookChange={(change) => setLook((before) => ({ ...before, ...change }))}
            onFramingChange={setFraming}
            onOccupancyChange={setOccupancy}
            onStep={setSelectedId}
            onExit={exitSeat}
          />
        )}
        {/* The same element in both views, so what was typed into the form survives. */}
        <details
          className="choose"
          open={!selected || changing}
          onToggle={(event) => selected && setChanging(event.currentTarget.open)}
        >
          <summary hidden={!selected}>Change seat or venue</summary>
          <div className="fields">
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
            {stadium && map && !error && (
              <SeatPicker
                key={stadium.spec.id}
                seats={stadium.seats}
                map={map}
                selected={selected}
                onSelect={enterSeat}
                submitRef={pickerButtonRef}
              />
            )}
          </div>
        </details>
        {!selected && !error && (
          <p className="hint">
            <span className="for-mouse">Drag to rotate, scroll to zoom, then click a seat.</span>
            <span className="for-touch">Drag to rotate, pinch to zoom, then tap a seat.</span>
          </p>
        )}
        {stadium && !error && (
          <details>
            <summary>Lighting and weather</summary>
            <EnvironmentPicker
              conditions={conditions}
              lighting={stadium.spec.lighting}
              onChange={setConditions}
            />
          </details>
        )}
        {stadium && (
          <details>
            <summary>Model details and sources</summary>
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
          </details>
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
