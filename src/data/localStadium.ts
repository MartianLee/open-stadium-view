import { generateSeats } from '../domain/generateSeats'
import type { StadiumSource, StadiumSpec } from '../domain/types'
import { allianzArena } from './allianzArena'
import { chaseCenter } from './chaseCenter'
import { daeguImBankPark } from './daeguImBankPark'
import { oval } from './oval'
import { seoulWorldCup } from './seoulWorldCup'

const specs = new Map<string, StadiumSpec>(
  [oval, seoulWorldCup, daeguImBankPark, allianzArena, chaseCenter].map((spec) => [spec.id, spec]),
)

export const localStadium: StadiumSource = {
  list: () => [...specs.values()].map(({ id, name }) => ({ id, name })),
  async load(id) {
    const spec = specs.get(id)
    if (!spec) throw new Error(`등록되지 않은 경기장입니다: ${id}`)
    return { spec, seats: generateSeats(spec) }
  },
}
