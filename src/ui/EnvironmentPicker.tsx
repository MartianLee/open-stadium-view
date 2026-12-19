import { type Conditions, TIMES, WEATHERS } from '../domain/environment'
import type { MatchLighting } from '../domain/types'

interface EnvironmentPickerProps {
  conditions: Conditions
  lighting: MatchLighting
  onChange: (conditions: Conditions) => void
}

/** Cannot be changed in indoor venues, but the chosen values are kept until returning outdoors. */
export function EnvironmentPicker({ conditions, lighting, onChange }: EnvironmentPickerProps) {
  return (
    <div className="environment" role="group" aria-label="Match time and weather">
      <label>
        Time
        <select
          value={conditions.time}
          disabled={lighting.indoor !== null}
          onChange={({ target }) =>
            onChange({ ...conditions, time: TIMES[target.selectedIndex].id })
          }
        >
          {TIMES.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Weather
        <select
          value={conditions.weather}
          disabled={lighting.indoor !== null}
          onChange={({ target }) =>
            onChange({ ...conditions, weather: WEATHERS[target.selectedIndex].id })
          }
        >
          {WEATHERS.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p className="hint">
        {lighting.indoor && 'Fixed indoor game lighting. '}
        {lighting.note}
      </p>
    </div>
  )
}
