import { type KeyboardEvent, useRef, useState } from 'react'
import type { SectionMap as Map, SectionShape } from '../domain/sectionMap'

// 지도 폭에 대한 글자 크기의 범위다. 더 작아야 들어가면 이름은 위쪽 안내에만 나온다.
const LABEL = { min: 0.013, max: 0.022 }

/** 기울어진 구역 안에 가로로 쓴 글이 들어가는 크기다. 한글은 1em, 숫자와 영문은 0.6em으로 어림한다. */
function fitText(text: string, { along, depth, tilt }: SectionShape['size']) {
  const ems = [...text].reduce((sum, char) => sum + (char > '\u00ff' ? 1 : 0.6), 0)
  const [cos, sin] = [Math.abs(Math.cos(tilt)), Math.abs(Math.sin(tilt))]
  return 0.9 * Math.min(along / (ems * cos + sin), depth / (ems * sin + cos))
}

/** 전체 이름이 들어가지 않으면 번호만 쓴다. */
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

/** 위에서 본 지도에서 구역을 고르는 대화상자와 여는 버튼이다. */
export function SectionMap({ map, selected, onPick }: SectionMapProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [pointed, setPointed] = useState<string | null>(null)
  const { sections, field, goalLabels, halfWidth, halfHeight } = map
  const width = halfWidth * 2

  const pick = (section: string) => {
    onPick(section)
    dialogRef.current?.close()
  }
  // 구역이 많아 Tab은 고른 구역에만 멈추고, 이웃 구역으로는 화살표로 옮긴다.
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
        지도에서 구역 고르기
      </button>
      <dialog
        ref={dialogRef}
        className="section-map"
        aria-label="구역 지도"
        onClose={() => setPointed(null)}
      >
        <header>
          <p>
            <strong>{pointed ?? selected}구역</strong>
            {pointed === null && ' 선택됨'}
          </p>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            닫기
          </button>
        </header>
        <svg viewBox={`${-halfWidth} ${-halfHeight} ${width} ${halfHeight * 2}`}>
          <rect
            className="field"
            x={-field.length / 2}
            y={-field.width / 2}
            width={field.length}
            height={field.width}
          />
          <g className="goals" fontSize={field.length / 14}>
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
                aria-label={`${section}구역`}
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
          이 앱의 모델로 그린 지도입니다. 구역의 이름과 경계는 실제 입장권과 다르며 판매 여부는 나타내지
          않습니다. 키보드에서는 화살표로 구역을 옮기고 Enter로 고릅니다.
        </p>
      </dialog>
    </>
  )
}
