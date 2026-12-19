import type { Framing, ScreenView } from '../domain/scoreboard'

const SIDE_LABEL = { side: 'side', end: 'end' }
const FRAMING_LABEL: Record<Framing, { name: string; part: string; share: string }> = {
  full: { name: 'Full body', part: 'Full body', share: 'a full body fills 80% of the screen height' },
  closeUp: { name: 'Close-up', part: 'Upper body', share: 'an upper body fills 90% of the screen height' },
}
const FRAMINGS = Object.keys(FRAMING_LABEL) as Framing[]

interface ScoreboardSampleProps {
  screen: ScreenView
  framing: Framing
  looking: boolean
  onFramingChange: (framing: Framing) => void
  onLook: () => void
}

/** Compares how large a player on the scoreboard looks from this seat with a player on the court. */
export function ScoreboardSample({
  screen,
  framing,
  looking,
  onFramingChange,
  onLook,
}: ScoreboardSampleProps) {
  const { part, share } = FRAMING_LABEL[framing]
  const { height, angle, courtAngle } = screen.sizes[framing]

  return (
    <div className="scoreboard-sample" role="group" aria-label="Players on the scoreboard">
      <button type="button" aria-pressed={looking} onClick={onLook}>
        Look at scoreboard
      </button>
      <div className="looks framings" role="group" aria-label="Screen framing">
        {FRAMINGS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={framing === id}
            onClick={() => onFramingChange(id)}
          >
            {FRAMING_LABEL[id].name}
          </button>
        ))}
      </div>
      <dl>
        <dt>{part} on the {SIDE_LABEL[screen.side]} screen</dt>
        <dd>{height.toFixed(1)} m</dd>
        <dt>Viewing angle</dt>
        <dd>{angle.toFixed(1)}°</dd>
        <dt>{part} at center court</dt>
        <dd>{courtAngle.toFixed(1)}°</dd>
      </dl>
      <p>
        Looks <strong>{(angle / courtAngle).toFixed(1)}×</strong> the size of a player at center court.
      </p>
      <p className="hint">
        This assumes {share}. Players look smaller in wide shots of the whole game. The height and
        depth of the scoreboard are also estimates. The real scoreboard has inner screens for courtside
        seats that are not in the model, so only the outer screens are compared.
      </p>
    </div>
  )
}
