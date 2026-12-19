import { type Conditions, TIMES, WEATHERS } from '../domain/environment'
import type { MatchLighting } from '../domain/types'

interface EnvironmentPickerProps {
  conditions: Conditions
  lighting: MatchLighting
  onChange: (conditions: Conditions) => void
}

/** 실내 경기장에서는 고를 수 없지만, 고른 값은 실외로 돌아올 때까지 그대로 둔다. */
export function EnvironmentPicker({ conditions, lighting, onChange }: EnvironmentPickerProps) {
  return (
    <div className="environment" role="group" aria-label="경기 시간과 날씨">
      <label>
        시간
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
        날씨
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
        {lighting.indoor && '실내 경기 조명 고정. '}
        {lighting.note}
      </p>
    </div>
  )
}
