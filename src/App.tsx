import { useEffect, useRef, useState } from 'react'
import { localStadium } from './data/localStadium'
import type { Seat, StadiumSpec } from './domain/types'
import { createViewer, type Viewer } from './scene/viewer'
import { SeatPanel } from './ui/SeatPanel'
import { SeatPicker } from './ui/SeatPicker'

const STADIUM_ID = 'oval'

export function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Viewer | null>(null)
  const [stadium, setStadium] = useState<{ spec: StadiumSpec; seats: Seat[] } | null>(null)
  const [error, setError] = useState<string | null>(null)
  // 좌석 ID가 있으면 좌석 시점, 없으면 조감이다.
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = stadium?.seats.find((seat) => seat.id === selectedId) ?? null

  useEffect(() => {
    let active = true
    localStadium.load(STADIUM_ID).then(
      (loaded) => active && setStadium(loaded),
      (reason: unknown) => active && setError(`경기장을 불러오지 못했습니다. ${reason}`),
    )
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!stadium || !containerRef.current) return
    try {
      viewerRef.current = createViewer(containerRef.current, stadium, setSelectedId)
    } catch (reason) {
      setError(`3D 화면을 열지 못했습니다. WebGL 지원 여부를 확인하세요. ${reason}`)
      return
    }
    return () => {
      viewerRef.current?.dispose()
      viewerRef.current = null
    }
  }, [stadium])

  useEffect(() => {
    if (selected) viewerRef.current?.enterSeat(selected)
    else viewerRef.current?.exitSeat()
  }, [selected])

  return (
    <main>
      <div className="viewer" ref={containerRef} />
      <aside className="sidebar">
        <h1>Open Stadium View</h1>
        {error && <p role="alert">{error}</p>}
        {stadium && (
          <SeatPicker seats={stadium.seats} selected={selected} onSelect={setSelectedId} />
        )}
        {selected ? (
          <SeatPanel seat={selected} onExit={() => setSelectedId(null)} />
        ) : (
          <p className="hint">드래그로 회전하고 휠로 확대한 뒤 좌석을 클릭하세요.</p>
        )}
      </aside>
    </main>
  )
}
