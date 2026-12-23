import { type KeyboardEvent, useRef, useState } from 'react'
import type { SectionMap as Map, SectionShape } from '../domain/sectionMap'

// Font size range relative to the map width. A name that only fits below it appears just in the header.
const LABEL = { min: 0.013, max: 0.022 }

/** Largest font size for horizontal text inside a tilted section. Assumes characters are 0.6em wide on average. */
function fitText(text: string, { along, depth, tilt }: SectionShape['size']) {
  const ems = text.length * 0.6
  const [cos, sin] = [Math.abs(Math.cos(tilt)), Math.abs(Math.sin(tilt))]
  return 0.9 * Math.min(along / (ems * cos + sin), depth / (ems * sin + cos))
}

/** Falls back to the number when the full name does not fit. */
function labelText({ section, size }: SectionShape, mapWidth: number) {
  for (const text of [section, section.match(/\d+$/)?.[0]]) {
    if (!text) continue
    const fontSize = Math.min(fitText(text, size), mapWidth * LABEL.max)
    if (fontSize >= mapWidth * LABEL.min) return { text, fontSize }
  }
  return null
}

interface SectionMapProps {
  map: Map
  selected: string
  onPick: (section: string) => void
}

/** The button and dialog for choosing a section on a map seen from above. */
export function SectionMap({ map, selected, onPick }: SectionMapProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [pointed, setPointed] = useState<string | null>(null)
  const { sections, field, ovalField, goalLabels, halfWidth, halfHeight } = map
  const width = halfWidth * 2
  // Each end label gets half of the field.
  const longest = Math.max(goalLabels.plusX.length, goalLabels.minusX.length)
  const goalFontSize = field.length * Math.min(1 / 14, 0.45 / (0.6 * longest))

  const pick = (section: string) => {
    onPick(section)
    dialogRef.current?.close()
  }
  // There are many sections, so Tab stops only at the chosen one and arrow keys move to its neighbors.
  const onKeyDown = (event: KeyboardEvent<SVGGElement>, section: string) => {
    const { previousElementSibling, nextElementSibling } = event.currentTarget
    const neighbor = {
      ArrowLeft: previousElementSibling,
      ArrowUp: previousElementSibling,
      ArrowRight: nextElementSibling,
      ArrowDown: nextElementSibling,
    }[event.key]
    if (neighbor === undefined && event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (neighbor === undefined) pick(section)
    else if (neighbor instanceof SVGElement && neighbor.matches('.section')) neighbor.focus()
  }

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()}>
        Choose section on map
      </button>
      <dialog
        ref={dialogRef}
        className="section-map"
        aria-label="Section map"
        onClose={() => setPointed(null)}
      >
        <header>
          <p>
            <strong>Section {pointed ?? selected}</strong>
            {pointed === null && ' selected'}
          </p>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </header>
        <svg viewBox={`${-halfWidth} ${-halfHeight} ${width} ${halfHeight * 2}`}>
          <rect
            className="field"
            x={-field.length / 2}
            y={-field.width / 2}
            width={field.length}
            height={field.width}
            rx={ovalField ? field.length / 2 : 0}
            ry={ovalField ? field.width / 2 : 0}
          />
          <g className="goals" fontSize={goalFontSize}>
            <text x={-field.length / 4}>{goalLabels.minusX}</text>
            <text x={field.length / 4}>{goalLabels.plusX}</text>
          </g>
          {sections.map((shape) => {
            const { section, level, outline, label } = shape
            const name = labelText(shape, width)
            return (
              <g
                key={section}
                className={level % 2 ? 'section upper' : 'section'}
                role="button"
                tabIndex={section === selected ? 0 : -1}
                aria-label={`Section ${section}`}
                aria-pressed={section === selected}
                onClick={() => pick(section)}
                onKeyDown={(event) => onKeyDown(event, section)}
                onPointerEnter={() => setPointed(section)}
                onPointerLeave={() => setPointed(null)}
                onFocus={() => setPointed(section)}
                onBlur={() => setPointed(null)}
              >
                <polygon points={outline.map((point) => point.join()).join(' ')} />
                {name && (
                  <text x={label[0]} y={label[1]} fontSize={name.fontSize}>
                    {name.text}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <p className="hint">
          This map is drawn from the app's own model. Section names and boundaries differ from real
          tickets, and it does not show availability. With a keyboard, use arrow keys and Enter.
        </p>
      </dialog>
    </>
  )
}
