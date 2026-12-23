import { type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { SectionMap as Map, SectionShape } from '../domain/sectionMap'

// Font size range on the screen (px). A name that only fits below it appears just in the header.
// In between, the size follows the map width, because an upper level can cover the ends of a wide name.
const LABEL = { min: 11, max: 20, share: 0.022 }
const ZOOMS = [1, 1.5, 2, 3, 4]

/** Largest font size for horizontal text inside a tilted section. Assumes characters are 0.6em wide on average. */
function fitText(text: string, { along, depth, tilt }: SectionShape['size']) {
  const ems = text.length * 0.6
  const [cos, sin] = [Math.abs(Math.cos(tilt)), Math.abs(Math.sin(tilt))]
  return 0.9 * Math.min(along / (ems * cos + sin), depth / (ems * sin + cos))
}

/** Falls back to the number when the full name does not fit or the whole map is small. */
function labelText({ section, size }: SectionShape, mapWidth: number, pixelsPerMeter: number) {
  const wanted = mapWidth * pixelsPerMeter * LABEL.share
  const largest = Math.min(Math.max(wanted, LABEL.min), LABEL.max) / pixelsPerMeter
  const number = section.match(/\d+$/)?.[0]
  for (const text of wanted < LABEL.min && number ? [number] : [section, number]) {
    if (!text) continue
    const fontSize = Math.min(fitText(text, size), largest)
    if (fontSize * pixelsPerMeter >= LABEL.min) return { text, fontSize }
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
  const areaRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<SVGGElement>(null)
  // Center of the visible part as a share of the map, kept while zooming. null means the chosen section.
  const centerRef = useRef<[number, number] | null>(null)
  const [area, setArea] = useState({ width: 0, height: 0 })
  const [zoom, setZoom] = useState(1)
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const pointed = hovered ?? focused
  const { sections, field, goalLabels, halfWidth, halfHeight } = map
  const width = halfWidth * 2
  const pixelsPerMeter =
    zoom * Math.min(area.width / width, area.height / (halfHeight * 2))

  // Each end label gets half of the field.
  const longest = Math.max(goalLabels.plusX.length, goalLabels.minusX.length)
  const goalFontSize = Math.min(
    field.length * Math.min(1 / 13, 0.45 / (0.6 * longest)),
    LABEL.max / pixelsPerMeter,
  )

  // The outer size, because scroll bars that appear while zoomed must not change the scale.
  const measure = () => {
    const element = areaRef.current
    if (element) setArea({ width: element.offsetWidth, height: element.offsetHeight })
  }
  useEffect(() => {
    if (!areaRef.current) return
    const observer = new ResizeObserver(measure)
    observer.observe(areaRef.current)
    return () => observer.disconnect()
  }, [])

  const open = () => {
    dialogRef.current?.showModal()
    measure()
    // Arrow keys work right away.
    selectedRef.current?.focus()
  }

  const zoomTo = (next: number) => {
    const element = areaRef.current
    if (!element) return
    const { scrollLeft, scrollTop, clientWidth, clientHeight, scrollWidth, scrollHeight } = element
    centerRef.current =
      zoom === 1
        ? null
        : [
            (scrollLeft + clientWidth / 2) / scrollWidth,
            (scrollTop + clientHeight / 2) / scrollHeight,
          ]
    setZoom(next)
  }

  useLayoutEffect(() => {
    const element = areaRef.current
    if (!element || zoom === 1) return
    if (centerRef.current) {
      const [x, y] = centerRef.current
      element.scrollLeft = x * element.scrollWidth - element.clientWidth / 2
      element.scrollTop = y * element.scrollHeight - element.clientHeight / 2
    } else if (selectedRef.current) {
      const [box, frame] = [selectedRef.current, element].map((e) => e.getBoundingClientRect())
      element.scrollLeft += box.left + box.width / 2 - frame.left - frame.width / 2
      element.scrollTop += box.top + box.height / 2 - frame.top - frame.height / 2
    }
  }, [zoom])

  const step = ZOOMS.indexOf(zoom)
  const [smaller, larger] = [ZOOMS[step - 1], ZOOMS[step + 1]]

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
    else if (neighbor instanceof SVGElement && neighbor.matches('.section')) {
      // The header names what Enter would choose, even if the pointer still rests on another section.
      setHovered(null)
      neighbor.focus()
    }
  }

  return (
    <>
      <button type="button" onClick={open}>
        Choose section on map
      </button>
      <dialog
        ref={dialogRef}
        className="section-map"
        aria-label="Section map"
        onClose={() => {
          setHovered(null)
          setFocused(null)
          setZoom(1)
        }}
      >
        <header>
          <p>
            <strong>Section {pointed ?? selected}</strong>
            {(pointed ?? selected) === selected && ' selected'}
          </p>
          {/* aria-disabled keeps the keyboard focus on a button that reaches its limit. */}
          <div className="zoom" role="group" aria-label="Map zoom">
            <button
              type="button"
              aria-label="Zoom out"
              aria-disabled={!smaller}
              onClick={() => smaller && zoomTo(smaller)}
            >
              −
            </button>
            <span>{zoom * 100}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              aria-disabled={!larger}
              onClick={() => larger && zoomTo(larger)}
            >
              +
            </button>
            <button type="button" aria-disabled={zoom === 1} onClick={() => zoomTo(1)}>
              Fit
            </button>
          </div>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </header>
        <div className="map-area" ref={areaRef}>
          <svg
            viewBox={`${-halfWidth} ${-halfHeight} ${width} ${halfHeight * 2}`}
            style={{ width: width * pixelsPerMeter, height: halfHeight * 2 * pixelsPerMeter }}
          >
            <polygon className="field" points={field.outline.map((point) => point.join()).join(' ')} />
            {goalFontSize * pixelsPerMeter >= LABEL.min && (
              <g className="goals" fontSize={goalFontSize}>
                <text x={-field.length / 4}>{goalLabels.minusX}</text>
                <text x={field.length / 4}>{goalLabels.plusX}</text>
              </g>
            )}
            {sections.map((shape) => {
              const { section, level, outline, label } = shape
              const name = labelText(shape, width, pixelsPerMeter)
              return (
                <g
                  key={section}
                  ref={section === selected ? selectedRef : undefined}
                  className={level % 2 ? 'section upper' : 'section'}
                  role="button"
                  tabIndex={section === selected ? 0 : -1}
                  aria-label={`Section ${section}`}
                  aria-pressed={section === selected}
                  onClick={() => pick(section)}
                  onKeyDown={(event) => onKeyDown(event, section)}
                  onPointerEnter={() => setHovered(section)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setFocused(section)}
                  onBlur={() => setFocused(null)}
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
        </div>
        <p className="hint">
          This map is drawn from the app's own model. Section names and boundaries differ from real
          tickets, and it does not show availability. With a keyboard, use arrow keys and Enter.
        </p>
      </dialog>
    </>
  )
}
