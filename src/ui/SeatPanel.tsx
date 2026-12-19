import { useState } from 'react'
import type { Framing, ScreenView } from '../domain/scoreboard'
import type { TargetId } from '../domain/targets'
import type { Seat } from '../domain/types'
import { ScoreboardSample } from './ScoreboardSample'

export interface SightLine {
  targetId: TargetId
  targetLabel: string
  obstacleName: string | null
}

interface SeatPanelProps {
  seat: Seat
  sightLines: SightLine[]
  screen: ScreenView | null // 전광판 화면이 없는 경기장은 null이다.
  framing: Framing
  fovRange: { min: number; max: number }
  onLook: (targetId: TargetId) => void
  onLookScreen: () => void
  onFramingChange: (framing: Framing) => void
  onFovChange: (fov: number) => void
  onExit: () => void
}

/** 시선과 시야각은 좌석마다 초기화하므로 key={seat.id}로 사용한다. */
export function SeatPanel({
  seat,
  sightLines,
  screen,
  framing,
  fovRange,
  onLook,
  onLookScreen,
  onFramingChange,
  onFovChange,
  onExit,
}: SeatPanelProps) {
  const [looking, setLooking] = useState<TargetId | 'scoreboard'>('center')
  const [fov, setFov] = useState(seat.fov)
  const blocked = sightLines.filter((line) => line.obstacleName !== null)

  return (
    <section className="card" aria-label="선택한 좌석">
      <h2>
        {seat.section}구역 {seat.row}열 {seat.seat}번
      </h2>
      <p className="seat-id">{seat.id}</p>

      <div className={blocked.length ? 'verdict blocked' : 'verdict clear'}>
        <strong>{blocked.length ? '일부 시야 방해' : '방해 없음'}</strong>
        {blocked.length > 0 && (
          <ul>
            {blocked.map((line) => (
              <li key={line.targetId}>
                {line.targetLabel}: {line.obstacleName}에 가림
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="hint">
        중앙과 양 골대, 세 지점만 검사한 추정입니다. 선수 모형, 관중, 실제 시설물, 조명과 날씨는
        반영하지 않습니다. 선수 모형의 키는 1.8m로 가정했습니다.
      </p>

      <div className="looks" role="group" aria-label="시선">
        {sightLines.map((line) => (
          <button
            key={line.targetId}
            type="button"
            aria-pressed={looking === line.targetId}
            onClick={() => {
              setLooking(line.targetId)
              onLook(line.targetId)
            }}
          >
            {line.targetLabel}
          </button>
        ))}
      </div>

      {screen && (
        <ScoreboardSample
          screen={screen}
          framing={framing}
          looking={looking === 'scoreboard'}
          onFramingChange={onFramingChange}
          onLook={() => {
            setLooking('scoreboard')
            onLookScreen()
          }}
        />
      )}

      <label>
        시야각 {fov}°
        <input
          type="range"
          min={fovRange.min}
          max={fovRange.max}
          value={fov}
          onChange={(event) => {
            const next = Number(event.target.value)
            setFov(next)
            onFovChange(next)
          }}
        />
      </label>

      <button type="button" onClick={onExit}>
        전체 보기
      </button>
    </section>
  )
}
