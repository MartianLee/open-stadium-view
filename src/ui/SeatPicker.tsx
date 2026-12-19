import { type FormEvent, type Ref, useState } from 'react'
import { nearestSeat } from '../domain/nearestSeat'
import type { SectionMap as Map } from '../domain/sectionMap'
import type { Seat } from '../domain/types'
import { SectionMap } from './SectionMap'

interface SeatPickerProps {
  seats: Seat[]
  map: Map
  selected: Seat | null
  onSelect: (id: string) => void
  submitRef: Ref<HTMLButtonElement>
}

const unique = <T,>(values: T[]) => [...new Set(values)]

export function SeatPicker({ seats, map, selected, onSelect, submitRef }: SeatPickerProps) {
  const [draft, setDraft] = useState(selected ?? seats[0])
  const [synced, setSynced] = useState(selected)

  // 캔버스에서 고른 좌석을 폼에도 반영한다.
  if (selected !== synced) {
    setSynced(selected)
    if (selected) setDraft(selected)
  }

  if (!draft) return null

  const inSection = seats.filter((seat) => seat.section === draft.section)
  const inRow = inSection.filter((seat) => seat.row === draft.row)

  const choose = (section: string, row: number, number: number) => {
    setDraft(nearestSeat(seats, section, row, number) ?? draft)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSelect(draft.id)
  }

  return (
    <form className="card picker" onSubmit={submit} aria-label="좌석 선택">
      <SectionMap
        map={map}
        selected={draft.section}
        onPick={(section) => choose(section, draft.row, draft.seat)}
      />
      <label>
        구역
        <select
          value={draft.section}
          onChange={(event) => choose(event.target.value, draft.row, draft.seat)}
        >
          {unique(seats.map((seat) => seat.section)).map((section) => (
            <option key={section}>{section}</option>
          ))}
        </select>
      </label>
      <label>
        열
        <select
          value={draft.row}
          onChange={(event) => choose(draft.section, Number(event.target.value), draft.seat)}
        >
          {unique(inSection.map((seat) => seat.row)).map((row) => (
            <option key={row}>{row}</option>
          ))}
        </select>
      </label>
      <label>
        번호
        <select
          value={draft.seat}
          onChange={(event) => choose(draft.section, draft.row, Number(event.target.value))}
        >
          {inRow.map((seat) => (
            <option key={seat.id}>{seat.seat}</option>
          ))}
        </select>
      </label>
      <button type="submit" ref={submitRef}>시야 보기</button>
    </form>
  )
}
