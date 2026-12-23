import type { Ref } from 'react'
import type { OccupancyId } from '../domain/crowd'
import type { CrowdReport } from '../domain/crowdReport'
import type { neighborSeats } from '../domain/neighborSeats'
import type { Framing, ScreenView } from '../domain/scoreboard'
import {
  describeTargets,
  formatReport,
  type SeatReport,
  seatName,
  summarizeVerdict,
  verdictTitle,
} from '../domain/seatReport'
import type { TargetId } from '../domain/targets'
import type { Seat } from '../domain/types'
import { CopyText } from './CopyText'
import { CrowdPicker } from './CrowdPicker'
import { ScoreboardSample } from './ScoreboardSample'

/** Where the camera points and how wide it sees. fov is null until the user changes the seat's own value. */
export interface Look {
  at: TargetId | 'scoreboard'
  fov: number | null
}

interface SeatPanelProps {
  venue: string
  seat: Seat
  neighbors: ReturnType<typeof neighborSeats>
  sight: { report: SeatReport; screen: ScreenView | null } | null // null when the 3D view failed
  shareUrl: string
  occupancy: OccupancyId
  crowd: CrowdReport | null // null when the seats are empty
  look: Look
  framing: Framing
  fovRange: { min: number; max: number }
  titleRef: Ref<HTMLHeadingElement>
  onLookChange: (change: Partial<Look>) => void
  onFramingChange: (framing: Framing) => void
  onOccupancyChange: (occupancy: OccupancyId) => void
  onStep: (id: string) => void
  onExit: () => void
}

/** Stays mounted from seat to seat, so the focus and open details survive stepping along a row. */
export function SeatPanel({
  venue,
  seat,
  neighbors,
  sight,
  shareUrl,
  occupancy,
  crowd,
  look,
  framing,
  fovRange,
  titleRef,
  onLookChange,
  onFramingChange,
  onOccupancyChange,
  onStep,
  onExit,
}: SeatPanelProps) {
  const fov = look.fov ?? seat.fov
  const { section, row, seat: number } = seat

  return (
    <section className="seat-panel" aria-label="Selected seat">
      <div className="pair">
        <button type="button" onClick={onExit}>
          Back to overview
        </button>
        <CopyText key={shareUrl} name="Copy link" text={shareUrl} success="Link copied." rows={3} />
      </div>

      <div>
        <p>{venue}</p>
        <h2 ref={titleRef} tabIndex={-1}>
          {seatName({ section, row, number })}
        </h2>
      </div>

      {sight && <VerdictCard report={sight.report} />}

      <div className="pair" role="group" aria-label="Seats in this row">
        <StepButton name="Previous seat" seat={neighbors.previous} onStep={onStep} />
        <StepButton name="Next seat" seat={neighbors.next} onStep={onStep} />
      </div>

      {sight && (
        <>
          <div className="looks" role="group" aria-label="Look direction">
            {sight.report.targets.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={look.at === id}
                onClick={() => onLookChange({ at: id })}
              >
                {label}
              </button>
            ))}
            {sight.screen && (
              <button
                type="button"
                className="wide"
                aria-pressed={look.at === 'scoreboard'}
                onClick={() => onLookChange({ at: 'scoreboard' })}
              >
                Look at scoreboard
              </button>
            )}
          </div>

          <label className="fov">
            Field of view {fov}°
            <input
              type="range"
              min={fovRange.min}
              max={fovRange.max}
              value={fov}
              onChange={(event) => onLookChange({ fov: Number(event.target.value) })}
            />
          </label>

          <CrowdPicker occupancy={occupancy} crowd={crowd} onChange={onOccupancyChange} />

          {sight.screen && (
            <ScoreboardSample
              screen={sight.screen}
              framing={framing}
              onFramingChange={onFramingChange}
            />
          )}

          <CopyText
            key={shareUrl}
            name="Copy result"
            text={formatReport(sight.report, shareUrl, crowd)}
            success="Copied the verdict, its limits and the address of this view."
            rows={8}
          />
        </>
      )}
    </section>
  )
}

function VerdictCard({ report }: { report: SeatReport }) {
  return (
    <div className={`verdict ${report.verdict}`}>
      <strong>{verdictTitle(report)}</strong>
      {summarizeVerdict(report).map((reason) => (
        <p key={reason}>{reason}</p>
      ))}
      <details>
        <summary>What was checked and limits</summary>
        <dl>
          {describeTargets(report).map(({ id, label, result }) => (
            <div key={id}>
              <dt>{label}</dt>
              <dd>{result}</dd>
            </div>
          ))}
          <div>
            <dt>Modeled obstacles checked</dt>
            <dd>{report.checkedObstacles}</dd>
          </div>
          <div>
            <dt>Seat ID</dt>
            <dd>{report.seat.id}</dd>
          </div>
        </dl>
        <p>{report.limits} Player figures are assumed to be 1.8 m tall.</p>
      </details>
    </div>
  )
}

interface StepButtonProps {
  name: string
  seat: Seat | null
  onStep: (id: string) => void
}

/** Uses aria-disabled at the end of a row, because a disabled button would drop the keyboard focus. */
function StepButton({ name, seat, onStep }: StepButtonProps) {
  return (
    <button type="button" aria-disabled={!seat} onClick={() => seat && onStep(seat.id)}>
      {name}
    </button>
  )
}
