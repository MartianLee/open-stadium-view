import { type FormEvent, type Ref, useMemo, useState } from 'react'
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
  const [adjusted, setAdjusted] = useState(false)

  // Show a seat picked on the canvas in the form too.
  if (selected !== synced) {
    setSynced(selected)
    setAdjusted(false)
    if (selected) setDraft(selected)
  }

  // The form renders again whenever the view changes, and a venue can have 110,000 seats.
  const sections = useMemo(() => unique(seats.map((seat) => seat.section)), [seats])
  const inSection = useMemo(
    () => seats.filter((seat) => seat.section === draft?.section),
    [seats, draft?.section],
  )

  if (!draft) return null

  const inRow = inSection.filter((seat) => seat.row === draft.row)

  const choose = (section: string, row: number, number: number) => {
    const next = nearestSeat(seats, section, row, number) ?? draft
    setDraft(next)
    setAdjusted(next.row !== row || next.seat !== number)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSelect(draft.id)
  }

  return (
    <form className="picker" onSubmit={submit} aria-label="Seat selection">
      <SectionMap
        map={map}
        selected={draft.section}
        onPick={(section) => choose(section, draft.row, draft.seat)}
      />
      <label>
        Section
        <select
          value={draft.section}
          onChange={(event) => choose(event.target.value, draft.row, draft.seat)}
        >
          {sections.map((section) => (
            <option key={section}>{section}</option>
          ))}
        </select>
      </label>
      <label>
        Row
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
        Seat
        <select
          value={draft.seat}
          onChange={(event) => choose(draft.section, draft.row, Number(event.target.value))}
        >
          {inRow.map((seat) => (
            <option key={seat.id}>{seat.seat}</option>
          ))}
        </select>
      </label>
      <p className="hint message" role="status">
        {adjusted && `Adjusted to the nearest seat: Row ${draft.row}, Seat ${draft.seat}.`}
      </p>
      <button type="submit" ref={submitRef}>View from seat</button>
    </form>
  )
}
