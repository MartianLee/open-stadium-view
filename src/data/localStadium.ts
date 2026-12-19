import { generateSeats } from '../domain/generateSeats'
import type { StadiumSource, StadiumSpec } from '../domain/types'
import { oval } from './oval'

const specs = new Map<string, StadiumSpec>([[oval.id, oval]])

export const localStadium: StadiumSource = {
  async load(id) {
    const spec = specs.get(id)
    if (!spec) throw new Error(`등록되지 않은 경기장입니다: ${id}`)
    return { spec, seats: generateSeats(spec) }
  },
}
