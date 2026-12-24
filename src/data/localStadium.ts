import { generateSeats } from '../domain/generateSeats'
import type { StadiumSource, StadiumSpec } from '../domain/types'
import { allianzArena } from './allianzArena'
import { anfield } from './anfield'
import { arthurAshe } from './arthurAshe'
import { azteca } from './azteca'
import { bellCentre } from './bellCentre'
import { bernabeu } from './bernabeu'
import { centreCourt } from './centreCourt'
import { chaseCenter } from './chaseCenter'
import { daeguImBankPark } from './daeguImBankPark'
import { dodgerStadium } from './dodgerStadium'
import { edenGardens } from './edenGardens'
import { fenwayPark } from './fenwayPark'
import { fnbStadium } from './fnbStadium'
import { gocheok } from './gocheok'
import { jamsilBaseball } from './jamsilBaseball'
import { kokugikan } from './kokugikan'
import { koshien } from './koshien'
import { kspoDome } from './kspoDome'
import { lambeauField } from './lambeauField'
import { lanxessArena } from './lanxessArena'
import { lords } from './lords'
import { madisonSquareGarden } from './madisonSquareGarden'
import { maracana } from './maracana'
import { mcg } from './mcg'
import { michiganStadium } from './michiganStadium'
import { narendraModi } from './narendraModi'
import { oval } from './oval'
import { philippeChatrier } from './philippeChatrier'
import { principality } from './principality'
import { rodLaver } from './rodLaver'
import { roseBowl } from './roseBowl'
import { sanSiro } from './sanSiro'
import { seoulWorldCup } from './seoulWorldCup'
import { signalIdunaPark } from './signalIdunaPark'
import { stadeDeFrance } from './stadeDeFrance'
import { tottenhamHotspur } from './tottenhamHotspur'
import { twickenham } from './twickenham'
import { wembley } from './wembley'

const specs = new Map<string, StadiumSpec>(
  [
    oval,
    seoulWorldCup,
    daeguImBankPark,
    jamsilBaseball,
    gocheok,
    kspoDome,
    allianzArena,
    tottenhamHotspur,
    wembley,
    anfield,
    principality,
    centreCourt,
    bernabeu,
    stadeDeFrance,
    chaseCenter,
    madisonSquareGarden,
    arthurAshe,
    michiganStadium,
    lambeauField,
    dodgerStadium,
    mcg,
    narendraModi,
    edenGardens,
    bellCentre,
    kokugikan,
    maracana,
    azteca,
    fnbStadium,
    fenwayPark,
    koshien,
    lords,
    twickenham,
    philippeChatrier,
    rodLaver,
    roseBowl,
    lanxessArena,
    sanSiro,
    signalIdunaPark,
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
