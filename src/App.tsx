import { useEffect, useMemo, useRef, useState } from 'react'
import { localStadium } from './data/localStadium'
import type { Framing, ScreenView } from './domain/scoreboard'
import { sectionMap } from './domain/sectionMap'
import { announceReport, type SeatReport } from './domain/seatReport'
import type { Seat, StadiumSpec } from './domain/types'
import { formatViewState, parseViewState } from './domain/viewState'
import { SEAT_FOV_RANGE } from './scene/camera'
import { createViewer, type Viewer } from './scene/viewer'
import { EnvironmentPicker } from './ui/EnvironmentPicker'
import { SeatPanel } from './ui/SeatPanel'
import { SeatPicker } from './ui/SeatPicker'

const STADIUMS = localStadium.list()
const STADIUM_IDS = STADIUMS.map(({ id }) => id)
const readAddress = () => parseViewState(window.location.search, STADIUM_IDS)

export function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Viewer | null>(null)
  const pickerButtonRef = useRef<HTMLButtonElement>(null)
  const [initial] = useState(readAddress)
  const [stadiumId, setStadiumId] = useState(initial.stadiumId)
  const [loaded, setLoaded] = useState<{ spec: StadiumSpec; seats: Seat[] } | null>(null)
  // 새 경기장을 불러오는 동안 이전 경기장의 좌석을 고를 수 없게 한다.
  const stadium = loaded?.spec.id === stadiumId ? loaded : null
  const [error, setError] = useState<string | null>(null)
  // 좌석 ID가 있으면 좌석 시점, 없으면 조감이다.
  const [selectedId, setSelectedId] = useState(initial.seatId)
  const [conditions, setConditions] = useState(initial.conditions)
  const [sight, setSight] = useState<{
    report: SeatReport
    screen: ScreenView | null
  } | null>(null)
  const [framing, setFraming] = useState<Framing>('full')
  const map = useMemo(() => stadium && sectionMap(stadium.spec), [stadium])
  const selected = stadium?.seats.find((seat) => seat.id === selectedId) ?? null
  const missingSeat = stadium !== null && selectedId !== null && !selected

  // 뒤로 가기와 앞으로 가기로 돌아온 주소를 화면에 적용한다.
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

  // 경기장이나 좌석이 바뀌면 방문 기록을 남기고, 시간과 날씨만 바뀌면 지금 기록을 고친다.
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
    // 좌석만 옮길 때는 지우지 않는다. 3D 화면을 열지 못한 상태가 그대로이기 때문이다.
    setError(null)
    localStadium.load(stadiumId).then(
      (next) => active && setLoaded(next),
      (reason: unknown) => {
        if (!active) return
        setLoaded(null)
        setError(`경기장을 불러오지 못했습니다. ${reason}`)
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
      setError(`3D 화면을 열지 못했습니다. WebGL 2를 지원하는 브라우저인지 확인하세요. ${reason}`)
      return
    }
    return () => {
      viewerRef.current?.dispose()
      viewerRef.current = null
    }
  }, [stadium])

  // 장면을 다시 만들면 처음 조건으로 돌아가므로 경기장이 바뀔 때도 전한다.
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

  // 경기장을 다시 열어도 고른 구도를 새 화면에 적용한다.
  useEffect(() => viewerRef.current?.showFraming(framing), [framing, stadium])

  const exitSeat = () => {
    setSelectedId(null)
    // 누른 버튼이 패널과 함께 사라지므로 포커스를 폼으로 옮긴다.
    pickerButtonRef.current?.focus()
  }

  // 주소창에는 앱과 무관한 값이 붙어 있을 수 있어 화면 상태만으로 공유할 주소를 만든다.
  const { origin, pathname } = window.location
  const shareUrl =
    origin + pathname + formatViewState({ stadiumId, seatId: selectedId, conditions }, STADIUM_IDS)

  // 이전 좌석의 판정이 잠깐이라도 보이지 않도록 ID가 맞을 때만 쓴다.
  const current = selected && sight?.report.seat.id === selected.id ? sight : null

  return (
    <main>
      <div
        className="viewer"
        ref={containerRef}
        role="img"
        aria-label="3D 경기장. 좌석 선택 폼으로도 같은 좌석을 고를 수 있습니다."
      />
      <p className="visually-hidden" role="status" aria-label="시야 판정">
        {current && announceReport(current.report)}
      </p>
      <aside className="sidebar">
        <h1>Open Stadium View</h1>
        {error && <p role="alert">{error}</p>}
        {missingSeat && (
          <p role="alert">주소의 좌석 {selectedId}을(를) 이 경기장 모델에서 찾지 못했습니다.</p>
        )}
        <label>
          경기장
          <select
            value={stadiumId}
            onChange={(event) => {
              setSelectedId(null)
              setStadiumId(event.target.value)
            }}
          >
            {!STADIUM_IDS.includes(stadiumId) && (
              <option value={stadiumId} disabled>
                없는 경기장
              </option>
            )}
            {STADIUMS.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {stadium && <p className="hint">{stadium.spec.note}</p>}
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
          <p className="hint">드래그로 회전하고 휠로 확대한 뒤 좌석을 클릭하세요.</p>
        )}
      </aside>
    </main>
  )
}
