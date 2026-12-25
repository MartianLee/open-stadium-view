import { generateSeats } from '../domain/generateSeats'
import type { StadiumSource, StadiumSpec } from '../domain/types'
import { allianzArena } from './allianzArena'
import { anfield } from './anfield'
import { arrowhead } from './arrowhead'
import { arthurAshe } from './arthurAshe'
import { azteca } from './azteca'
import { bellCentre } from './bellCentre'
import { bernabeu } from './bernabeu'
import { bombonera } from './bombonera'
import { centreCourt } from './centreCourt'
import { chaseCenter } from './chaseCenter'
import { cryptoArena } from './cryptoArena'
import { daeguImBankPark } from './daeguImBankPark'
import { dodgerStadium } from './dodgerStadium'
import { edenGardens } from './edenGardens'
import { edenPark } from './edenPark'
import { fenwayPark } from './fenwayPark'
import { fnbStadium } from './fnbStadium'
import { gocheok } from './gocheok'
import { indianWells } from './indianWells'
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
import { oldTrafford } from './oldTrafford'
import { oval } from './oval'
import { philippeChatrier } from './philippeChatrier'
import { principality } from './principality'
import { rodLaver } from './rodLaver'
import { roseBowl } from './roseBowl'
import { sanSiro } from './sanSiro'
import { scg } from './scg'
import { scotiabankArena } from './scotiabankArena'
import { seoulWorldCup } from './seoulWorldCup'
import { signalIdunaPark } from './signalIdunaPark'
import { stadeDeFrance } from './stadeDeFrance'
import { tokyoDome } from './tokyoDome'
import { tottenhamHotspur } from './tottenhamHotspur'
import { twickenham } from './twickenham'
import { wembley } from './wembley'
import { wrigleyField } from './wrigleyField'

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
    wrigleyField,
    tokyoDome,
    edenPark,
    scg,
    indianWells,
    cryptoArena,
    scotiabankArena,
    arrowhead,
    oldTrafford,
    bombonera,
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
