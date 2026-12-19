import { type FormEvent, type Ref, useState } from 'react'
import type { Seat } from '../domain/types'

interface SeatPickerProps {
  seats: Seat[]
  selected: Seat | null
  onSelect: (id: string) => void
  submitRef: Ref<HTMLButtonElement>
}

const unique = <T,>(values: T[]) => [...new Set(values)]

export function SeatPicker({ seats, selected, onSelect, submitRef }: SeatPickerProps) {
  const [draft, setDraft] = useState(seats[0])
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
    // 구역마다 열 수가, 열마다 좌석 수가 다르므로 없는 번호는 가장 가까운 좌석으로 맞춘다.
    const inSection = seats.filter((seat) => seat.section === section)
    const inRow = inSection.filter((seat) => seat.row === row)
    const candidates = inRow.length ? inRow : inSection
    setDraft(candidates.find((seat) => seat.seat === number) ?? candidates[candidates.length - 1])
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSelect(draft.id)
  }

  return (
    <form className="card picker" onSubmit={submit} aria-label="좌석 선택">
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
