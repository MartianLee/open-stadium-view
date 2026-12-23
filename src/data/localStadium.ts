import { generateSeats } from '../domain/generateSeats'
import type { StadiumSource, StadiumSpec } from '../domain/types'
import { allianzArena } from './allianzArena'
import { arthurAshe } from './arthurAshe'
import { chaseCenter } from './chaseCenter'
import { daeguImBankPark } from './daeguImBankPark'
import { jamsilBaseball } from './jamsilBaseball'
import { kspoDome } from './kspoDome'
import { mcg } from './mcg'
import { michiganStadium } from './michiganStadium'
import { oval } from './oval'
import { seoulWorldCup } from './seoulWorldCup'

const specs = new Map<string, StadiumSpec>(
  [
    oval,
    seoulWorldCup,
    daeguImBankPark,
    jamsilBaseball,
    kspoDome,
    allianzArena,
    chaseCenter,
    arthurAshe,
    michiganStadium,
    mcg,
  ].map((spec) => [spec.id, spec]),
)

export const localStadium: StadiumSource = {
  list: () => [...specs.values()].map(({ id, name, country }) => ({ id, name, country })),
  async load(id) {
    const spec = specs.get(id)
    if (!spec) throw new Error(`Unknown venue: ${id}`)
    return { spec, seats: generateSeats(spec) }
  },
}
