import { OCCUPANCIES, type OccupancyId } from '../domain/crowd'
import { CROWD_CAVEAT, type CrowdReport, describeCrowd } from '../domain/crowdReport'

interface CrowdPickerProps {
  occupancy: OccupancyId
  crowd: CrowdReport | null // null when the seats are empty
  onChange: (occupancy: OccupancyId) => void
}

/** Kept away from the verdict card, because the verdict never counts people. */
export function CrowdPicker({ occupancy, crowd, onChange }: CrowdPickerProps) {
  return (
    <div className="crowd">
      <span id="crowd-label">Seats taken by people</span>
      <div className="occupancies" role="group" aria-labelledby="crowd-label">
        {OCCUPANCIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={occupancy === id}
            onClick={() => onChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {crowd && (
        <>
          {describeCrowd(crowd).map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
          <p className="hint">{CROWD_CAVEAT}</p>
        </>
      )}
    </div>
  )
}
