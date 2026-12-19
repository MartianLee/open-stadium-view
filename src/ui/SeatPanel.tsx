import { useState } from 'react'
import type { Framing, ScreenView } from '../domain/scoreboard'
import { explainVerdict, type SeatReport, seatName, VERDICT_LABEL } from '../domain/seatReport'
import type { TargetId } from '../domain/targets'
import type { Seat } from '../domain/types'
import { CopyReport } from './CopyReport'
import { ScoreboardSample } from './ScoreboardSample'

interface SeatPanelProps {
  seat: Seat
  report: SeatReport
  shareUrl: string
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
  report,
  shareUrl,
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

  return (
    <section className="card" aria-label="선택한 좌석">
      <h2>{seatName(report.seat)}</h2>
      <p className="seat-id">{seat.id}</p>

      <div className={`verdict ${report.verdict}`}>
        <strong>{VERDICT_LABEL[report.verdict]}</strong>
        <ul>
          {explainVerdict(report).map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>
      <p className="hint">{report.limits} 선수 모형의 키는 1.8m로 가정했습니다.</p>

      <div className="looks" role="group" aria-label="시선">
        {report.targets.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={looking === id}
            onClick={() => {
              setLooking(id)
              onLook(id)
            }}
          >
            {label}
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

      <CopyReport key={shareUrl} report={report} url={shareUrl} />

      <button type="button" onClick={onExit}>
        전체 보기
      </button>
    </section>
  )
}
