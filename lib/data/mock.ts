import { makeRng, slugify } from './rng'
import { academyPrograms } from './academy'
import { OFFICIAL_MATCH_SHEETS, type OfficialSheetSide } from './matchSheets'
import type {
  Academy,
  Agent,
  Article,
  ChantEntry,
  City,
  Club,
  Coach,
  Commission,
  Competition,
  DigitalCard,
  ExecutiveMember,
  FanBadge,
  FanClubAssociation,
  FanLevel,
  FanZonePost,
  HonourRecord,
  Match,
  MatchEvent,
  NationalTeam,
  Official,
  OfficialDocument,
  PartnerOffer,
  Player,
  PlayerAttributes,
  PositionFamiliarity,
  PresidentPromise,
  Product,
  QuizQuestion,
  Referee,
  OfficialDesignation,
  Region,
  RewardEntry,
  ScoutReport,
  SeasonStat,
  Stadium,
  StandingRow,
  TransparencyRecord,
  Video,
  XpAction,
} from './types'

export const IS_DEMO_DATA = true

let rng = makeRng(20260917)

// Date du jour (âges des joueurs, échéances de contrat).
const TODAY = new Date()

function addDays(base: Date, days: number) {
  const d = new Date(base)
  d.setDate(d.getDate() + days)
  return d
}

// ---------------------------------------------------------------------------
// Geography
// ---------------------------------------------------------------------------
export const regions: Region[] = [
  { id: 'r-abidjan', name: 'District Autonome d’Abidjan' },
  { id: 'r-yamoussoukro', name: 'District Autonome de Yamoussoukro' },
  { id: 'r-gbeke', name: 'Gbêké' },
  { id: 'r-haut-sassandra', name: 'Haut-Sassandra' },
  { id: 'r-poro', name: 'Poro' },
  { id: 'r-tonkpi', name: 'Tonkpi' },
  { id: 'r-goh', name: 'Gôh' },
  { id: 'r-indenie-djuablin', name: 'Indénié-Djuablin' },
  { id: 'r-bounkani', name: 'Bounkani' },
  { id: 'r-bas-sassandra', name: 'Bas-Sassandra' },
]

export const cities: City[] = [
  { id: 'c-abidjan', name: 'Abidjan', regionId: 'r-abidjan' },
  { id: 'c-yamoussoukro', name: 'Yamoussoukro', regionId: 'r-yamoussoukro' },
  { id: 'c-bouake', name: 'Bouaké', regionId: 'r-gbeke' },
  { id: 'c-daloa', name: 'Daloa', regionId: 'r-haut-sassandra' },
  { id: 'c-korhogo', name: 'Korhogo', regionId: 'r-poro' },
  { id: 'c-man', name: 'Man', regionId: 'r-tonkpi' },
  { id: 'c-gagnoa', name: 'Gagnoa', regionId: 'r-goh' },
  { id: 'c-abengourou', name: 'Abengourou', regionId: 'r-indenie-djuablin' },
  { id: 'c-bondoukou', name: 'Bondoukou', regionId: 'r-bounkani' },
  { id: 'c-san-pedro', name: 'San-Pédro', regionId: 'r-bas-sassandra' },
]

function cityName(id: string) {
  return cities.find((c) => c.id === id)?.name ?? ''
}

// ---------------------------------------------------------------------------
// Stadiums
// ---------------------------------------------------------------------------
// Stades réels uniquement. Les caractéristiques non confirmées (pelouse,
// vestiaires, éclairage, capacité…) restent vides plutôt qu'inventées.
export const stadiums: Stadium[] = [
  { id: 'st-ebimpe', slug: 'stade-olympique-alassane-ouattara', name: 'Stade Olympique Alassane Ouattara (Ebimpé)', cityId: 'c-abidjan', capacity: 60000, built: 2020, note: 'Plus grand stade du pays, stade de la finale de la CAN 2023.' },
  { id: 'st-fhb', slug: 'stade-felix-houphouet-boigny', name: 'Stade Félix Houphouët-Boigny', cityId: 'c-abidjan', note: 'Stade historique du Plateau, rénové pour la CAN 2023.' },
  { id: 'st-paix-bouake', slug: 'stade-de-la-paix-bouake', name: 'Stade de la Paix', cityId: 'c-bouake', capacity: 40000, built: 1984, note: 'Construit pour la CAN 1984, rénové pour la CAN 2023.' },
  { id: 'st-ckb', slug: 'stade-charles-konan-banny', name: 'Stade Charles Konan Banny', cityId: 'c-yamoussoukro', capacity: 20000, built: 2023, note: 'Stade de la CAN 2023.' },
  { id: 'st-agc', slug: 'stade-amadou-gon-coulibaly', name: 'Stade Amadou Gon Coulibaly', cityId: 'c-korhogo', capacity: 20000, built: 2023, note: 'Stade de la CAN 2023.' },
  { id: 'st-champroux', slug: 'stade-robert-champroux', name: 'Stade Robert Champroux', cityId: 'c-abidjan', note: 'Stade de Marcory (Abidjan), utilisé en Ligue 2 (feuille de match officielle LFP, saison 2026-2027).' },
  { id: 'st-cntf-bingerville', slug: 'cntf-bingerville', name: 'Centre National Technique de Football (CNTF) de Bingerville', cityId: 'c-abidjan', note: 'Bingerville (district d’Abidjan). Terrain de Ligue 1 désigné sur les feuilles de match et le programme officiel LFP 2026-2027.' },
  { id: 'st-complexe-bingerville', slug: 'complexe-sportif-de-bingerville', name: 'Complexe sportif de Bingerville', cityId: 'c-abidjan', note: 'Bingerville (district d’Abidjan). Terrain de Ligue 1 désigné sur les feuilles de match et le programme officiel LFP 2026-2027.' },
  { id: 'st-pokou', slug: 'stade-laurent-pokou', name: 'Stade Laurent Pokou', cityId: 'c-san-pedro', capacity: 20000, built: 2023, note: 'Stade de la CAN 2023.' },
]

// Clubs réels de Ligue 1 (16, saison 2026-2027) et Ligue 2 (28, poules A/B,
// saison 2026-2027), communiqués par la presse ivoirienne (flashscore.fr,
// ami-sportif.com, africasport.org, sport-ivoire.ci) — au 20 septembre 2026.
const REAL_LIGUE1_CLUBS = [
  'ASEC Mimosas', 'Yakro FC', 'FC San Pedro', 'Zoman FC', 'SOA', 'Stella Club',
  'Bouaké FC', 'AFAD Plateau', 'CO Korhogo', 'ES Agboville', 'Stade d’Abidjan',
  'FC Mouna', 'OFC Adiaké', 'SOL FC', 'US Tchologo', 'ISCA Inova',
]
const REAL_LIGUE2_POULE_A = [
  'FC OSA', 'AS Athletic', 'Leader Foot', 'Denguélé FC', 'Africa Sports', 'SC Gagnoa',
  'AS Tanda', 'AS Divo', 'CO Bouaflé', 'Leader SC Marcory', 'JAC Angré', 'Lanfiara FC',
  'Sirocco FC', 'Don Koff FC',
]
const REAL_LIGUE2_POULE_B = [
  'Racing Club Abidjan', 'JAC Zuénoula', 'Siguilolo FC', 'ES Bingerville', 'Séwé Sport',
  'WAC', 'Issia Wazy', 'LYS FC', 'Agir FC', 'Atlantis FC', '2 Plateaux FC', 'ESPI',
  'RFC Aboisso', 'Nour FC',
]
const REAL_PRO_CLUBS = [...REAL_LIGUE1_CLUBS, ...REAL_LIGUE2_POULE_A, ...REAL_LIGUE2_POULE_B]

const REAL_CLUB_CITY: Record<string, string> = {
  'ASEC Mimosas': 'c-abidjan',
  'Yakro FC': 'c-yamoussoukro',
  'FC San Pedro': 'c-san-pedro',
  'Stella Club': 'c-abidjan',
  'SOA': 'c-yamoussoukro',
  'Bouaké FC': 'c-bouake',
  'AFAD Plateau': 'c-abidjan',
  'CO Korhogo': 'c-korhogo',
  'Stade d’Abidjan': 'c-abidjan',
  'SOL FC': 'c-abidjan',
  'Africa Sports': 'c-abidjan',
  'SC Gagnoa': 'c-gagnoa',
  'Leader SC Marcory': 'c-abidjan',
  'JAC Angré': 'c-abidjan',
  'Racing Club Abidjan': 'c-abidjan',
  'ES Bingerville': 'c-abidjan',
  'Séwé Sport': 'c-san-pedro',
  '2 Plateaux FC': 'c-abidjan',
}

// Écussons officiels réels fournis par l'utilisateur — sinon écusson SVG généré.
const REAL_CLUB_CRESTS: Record<string, string> = {
  'AFAD Plateau': '/crests/afad-plateau.png',
  'AS Athletic': '/crests/as-athletic.jpg',
  'AS Divo': '/crests/as-divo.jpg',
  'AS Tanda': '/crests/as-tanda.png',
  'ASEC Mimosas': '/crests/asec-mimosas.png',
  'Africa Sports': '/crests/africa-sports.png',
  'Bouaké FC': '/crests/bouake-fc.png',
  'CO Bouaflé': '/crests/co-bouafle.jpg',
  'CO Korhogo': '/crests/co-korhogo.png',
  'Denguélé FC': '/crests/denguele-fc.jpg',
  'ES Agboville': '/crests/es-agboville.jpg',
  'FC Mouna': '/crests/fc-mouna.png',
  'FC San Pedro': '/crests/fc-san-pedro.png',
  'ISCA Inova': '/crests/isca-inova.webp',
  'JAC Angré': '/crests/jac-angre.jpg',
  'Lanfiara FC': '/crests/lanfiara-fc.png',
  'Leader Foot': '/crests/leader-foot.png',
  'Leader SC Marcory': '/crests/leader-sc-marcory.jpg',
  'OFC Adiaké': '/crests/ofc-adiake.png',
  'SC Gagnoa': '/crests/sc-gagnoa.jpg',
  'FC OSA': '/crests/fc-osa.jpg',
  'Racing Club Abidjan': '/crests/racing-club-abidjan.png',
  'SOA': '/crests/soa.png',
  'SOL FC': '/crests/sol-fc.jpg',
  'Stade d’Abidjan': '/crests/stade-dabidjan.png',
  'Stella Club': '/crests/stella-club.jpg',
  'US Tchologo': '/crests/us-tchologo.jpg',
  'Yakro FC': '/crests/yakro-fc.png',
  'Zoman FC': '/crests/zoman-fc.jpg',
  // Extraits des visuels de match et de classement publiés par les clubs, relayés par Mondialsport (saisons 2025-26 et 2026-27).
  'Sirocco FC': '/crests/sirocco-fc.webp',
  'Don Koff FC': '/crests/don-koff-fc.webp',
  'JAC Zuénoula': '/crests/jac-zuenoula.webp',
  'Siguilolo FC': '/crests/siguilolo-fc.webp',
  'ES Bingerville': '/crests/es-bingerville.webp',
  'Séwé Sport': '/crests/sewe-sport.webp',
  'WAC': '/crests/wac.webp',
  'Issia Wazy': '/crests/issia-wazy.webp',
  'LYS FC': '/crests/lys-fc.webp',
  'Agir FC': '/crests/agir-fc.webp',
  'Atlantis FC': '/crests/atlantis-fc.webp',
  '2 Plateaux FC': '/crests/2-plateaux-fc.webp',
  'ESPI': '/crests/espi.webp',
  'RFC Aboisso': '/crests/rfc-aboisso.webp',
  'Nour FC': '/crests/nour-fc.webp',
}

const clubColorPairs: [string, string][] = [
  ['#087443', '#ffffff'], ['#ff7a00', '#041b12'], ['#041b12', '#ff7a00'],
  ['#d42d28', '#ffffff'], ['#0b1110', '#f5f3ee'], ['#ffffff', '#087443'],
  ['#1b4fd6', '#ffffff'], ['#7a1fa8', '#f5f3ee'],
]

const PRO_CLUB_COUNT = REAL_PRO_CLUBS.length
const L2_POULE_A_START = REAL_LIGUE1_CLUBS.length
const L2_POULE_B_START = L2_POULE_A_START + REAL_LIGUE2_POULE_A.length

// Stade de résidence, seulement lorsqu'il est confirmé (matchs à domicile relayés par la presse).
const REAL_CLUB_STADIUM: Record<string, string> = {
  'Yakro FC': 'st-ckb',
  'FC San Pedro': 'st-pokou',
  'Bouaké FC': 'st-paix-bouake',
}

// Clubs réels uniquement (Ligue 1 et Ligue 2). Président, année de fondation,
// site web et palmarès ne sont affichés que lorsqu'ils sont renseignés depuis
// une source officielle — rien n'est inventé.
export const clubs: Club[] = Array.from({ length: PRO_CLUB_COUNT }, (_, i) => {
  const name = REAL_PRO_CLUBS[i]
  // Ville vide tant qu'elle n'est pas confirmée.
  const cityId = REAL_CLUB_CITY[name] ?? ''
  const category = 'Professionnel'
  const group: Club['group'] = i >= L2_POULE_A_START && i < L2_POULE_B_START ? 'A' : i >= L2_POULE_B_START && i < PRO_CLUB_COUNT ? 'B' : null
  const slug = slugify(name)
  return {
    id: `club-${i}`,
    slug,
    name,
    // Nom complet (les abréviations automatiques donnaient « Don FC », « 2 FC », « FC Pedro »).
    shortName: name,
    cityId,
    stadiumId: REAL_CLUB_STADIUM[name] ?? null,
    colors: rng.pick(clubColorPairs),
    crestInitials: name
      .split(' ')
      .map((w) => w[0])
      .slice(0, 3)
      .join('')
      .toUpperCase(),
    crestUrl: REAL_CLUB_CRESTS[name],
    gender: 'M',
    category,
    group,
    competitionIds: [],
    honours: [],
    achievements: [],
  }
})

// Division 3 (Championnat National Amateur) 2026-2027 : 40 clubs répartis en
// 4 poules de 10, début le 16 octobre 2026 à Korhogo — composition publiée par
// la FIF et relayée par sport-ivoire.ci et ami-sportif.com (1er octobre 2026).
// Ville renseignée seulement lorsqu'elle figure dans le nom du club.
const REAL_D3_POULES: Record<'A' | 'B' | 'C' | 'D', string[]> = {
  A: ['Alliance de l’Indénié', 'Cosmos FC', 'Espoir de Koumassi', 'FC Nafana', 'USC Bassam', 'International Camdine', 'Les Séraphins', 'Ivoire Académie', 'US Fermiers', 'EFYM'],
  B: ['ASI d’Abengourou', 'Magic System FC', 'Sacraboutou', 'Satellite FC', 'Songon FC', 'Shadrac FC', 'ASPEA', 'JCAT', 'Casy Foot', 'Yopougon FC'],
  C: ['Académie Diakité FC', 'Académie Tuo Football', 'ASC Bouaké', 'Espérance FC Bouaké', 'FC Bintanan', 'G27 FC', 'Max United FC', 'OC Taabo', 'Réal d’Abobo', 'Young Stallion ETK'],
  D: ['Abondance Sport FC', 'ASC Ouragahio', 'AS Lianes de Danané', 'ES Bafing', 'Academy Kimbe', 'Gbalet Sport de Buyo', 'Gemelos FC', 'Marahoué FC', 'RC Daloa', 'ZT FC'],
}
const REAL_D3_CITY: Record<string, string> = {
  'Espoir de Koumassi': 'c-abidjan', 'Yopougon FC': 'c-abidjan', 'Réal d’Abobo': 'c-abidjan', 'Songon FC': 'c-abidjan',
  'ASI d’Abengourou': 'c-abengourou', 'ASC Bouaké': 'c-bouake', 'Espérance FC Bouaké': 'c-bouake', 'RC Daloa': 'c-daloa',
}
const REAL_D3_FORMER_NAME: Record<string, string> = {
  'Magic System FC': 'ex-Racing Club de Koumassi', 'Academy Kimbe': 'ex-FC Solidarité', 'Gemelos FC': 'ex-Tussuamy',
}
const D3_CLUB_IDS: string[] = []
;(Object.keys(REAL_D3_POULES) as ('A' | 'B' | 'C' | 'D')[]).forEach((group) => {
  REAL_D3_POULES[group].forEach((name) => {
    const i = D3_CLUB_IDS.length
    const id = `club-d3-${i}`
    D3_CLUB_IDS.push(id)
    const words = name.replace(/’/g, ' ').split(' ').filter(Boolean)
    clubs.push({
      id,
      slug: slugify(name),
      name,
      shortName: name,
      cityId: REAL_D3_CITY[name] ?? '',
      stadiumId: null,
      colors: clubColorPairs[i % clubColorPairs.length],
      crestInitials: words.map((w) => w[0]).slice(0, 3).join('').toUpperCase(),
      gender: 'M',
      category: 'Amateur',
      group,
      formerName: REAL_D3_FORMER_NAME[name],
      competitionIds: [],
      honours: [],
      achievements: [],
    })
  })
})

/** Ligue principale d'un club, avec sa poule le cas échéant (« Ligue 2 · Poule A »). */
export function clubLeagueLabel(club: Club): string {
  if (club.competitionIds.includes('comp-l1')) return 'Ligue 1'
  const poule = club.group ? ` · Poule ${club.group}` : ''
  if (club.competitionIds.includes('comp-l2') || (club.group && club.category === 'Professionnel')) return `Ligue 2${poule}`
  if (club.competitionIds.includes('comp-d3') || (club.group && club.category === 'Amateur')) return `Division 3${poule}`
  return club.category
}

function clubBySlug(slug: string) {
  return clubs.find((c) => c.slug === slug)
}


// ---------------------------------------------------------------------------
// Coaches
// ---------------------------------------------------------------------------
// Entraîneurs : aucun nom inventé. La liste se remplit à partir des
// staffs officiels communiqués par les clubs et la FIF.
export const coaches: Coach[] = []

// ---------------------------------------------------------------------------
// Referees / Officials / Agents
// ---------------------------------------------------------------------------
// Arbitres, délégués, commissaires et dirigeants : aucune personne inventée.
// Ces annuaires se remplissent à partir des désignations et listes officielles
// (Commission Centrale d'Arbitrage, clubs, FIF).
export const referees: Referee[] = []

export const officials: Official[] = []

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------

// Effectif réel de l'ASEC Mimosas — numérotation officielle saison 2026-2027
// (fiche club transmise par l'utilisateur). Nom, poste et numéro de maillot
// réels ; âge, attributs, contrat et statistiques restent générés (non
// communiqués par le club) — voir Player.realRoster.
interface RealRosterEntry {
  number?: number
  name: string
  position: 'Gardien' | 'Défenseur' | 'Milieu' | 'Attaquant'
  detail?: string
  height?: number
  weight?: number
  birthdate?: string
}

const REAL_ASEC_MIMOSAS_ROSTER: RealRosterEntry[] = [
  { number: 2, name: 'Mohamed Ali Yabré', position: 'Défenseur' },
  { number: 3, name: 'Gaoussou Samaké', position: 'Défenseur' },
  { number: 4, name: 'Kouassi Mickael Blé', position: 'Défenseur' },
  { number: 6, name: 'Wilfried Semelo Guei', position: 'Milieu' },
  { number: 7, name: 'Deha Rivaldo Sro', position: 'Attaquant' },
  { number: 9, name: 'Bakaré Kevin Ouato', position: 'Attaquant' },
  { number: 10, name: 'Saint-Jean Firmin Koré', position: 'Attaquant' },
  { number: 11, name: 'Brou David Koffi', position: 'Attaquant' },
  { number: 12, name: 'Franck Eric Zaballa Kouassi', position: 'Attaquant' },
  { number: 13, name: 'Abdoul Abass Maiga', position: 'Milieu' },
  { number: 14, name: 'Younouss Tembely', position: 'Milieu' },
  { number: 15, name: 'Seydou Fané', position: 'Milieu' },
  { number: 16, name: 'Ruben Levy Yelo', position: 'Gardien' },
  { number: 18, name: 'Othiniel Ephraim Godo', position: 'Défenseur' },
  { number: 19, name: 'Ben Guel Kouyaté', position: 'Attaquant' },
  { number: 20, name: 'Olivier D’avila Sou', position: 'Milieu' },
  { number: 21, name: 'Ayayi Charles Folly', position: 'Gardien' },
  { number: 22, name: 'Guy Stephane Bedi', position: 'Attaquant' },
  { number: 23, name: 'Aimé Guy Urbain Lasme', position: 'Attaquant' },
  { number: 24, name: 'Ousmane Diarra', position: 'Défenseur' },
  { number: 25, name: 'Youssifou Atté', position: 'Défenseur' },
  { number: 26, name: 'Franck Carlos Zouzou', position: 'Défenseur' },
  { number: 27, name: 'Abdoulaye Samassa', position: 'Défenseur' },
  { number: 28, name: 'Zoumana Kané', position: 'Milieu' },
  { number: 29, name: 'Franck Armel Amany', position: 'Attaquant' },
  { number: 31, name: 'Hibrahime Oularé', position: 'Milieu' },
  { number: 32, name: 'Ziega Yannick Koutou', position: 'Attaquant' },
  { number: 33, name: 'Adama Fofana', position: 'Milieu' },
  { number: 35, name: 'Zokou Benito Zadi', position: 'Défenseur' },
  { number: 36, name: 'Dakaud Guy Serge Gnahoré', position: 'Milieu' },
  { number: 37, name: 'Cedric Jonathan Gobehi', position: 'Attaquant' },
  { number: 38, name: 'Souhalio Bamba', position: 'Attaquant' },
  { number: 39, name: 'Josué Caleb Zouzoua', position: 'Attaquant' },
  { number: 40, name: 'Ousmane Zombra', position: 'Gardien' },
]

// Effectif réel de Yakro FC — site officiel du club (yakrofc.ci, page
// « Ligue 1 professionnelle Hommes »).
const REAL_YAKRO_FC_ROSTER: RealRosterEntry[] = [
  { number: 1, name: 'Bouba Konaté', position: 'Gardien', detail: 'Gardien de but' },
  { number: 16, name: 'Koné Zoumana', position: 'Gardien', detail: 'Gardien de but' },
  { number: 30, name: 'Dosso Ilan Ismahila', position: 'Gardien', detail: 'Gardien de but' },
  { number: 2, name: 'Traoré Daouda', position: 'Défenseur', detail: 'Latéral gauche' },
  { number: 3, name: 'Dia Wah Mickael', position: 'Défenseur', detail: 'Latéral gauche' },
  { number: 5, name: 'Boubli Ange Messi', position: 'Défenseur', detail: 'Latéral gauche' },
  { number: 6, name: 'N’Goran Doh Kouassi Dima', position: 'Défenseur', detail: 'Défenseur central' },
  { number: 12, name: 'Sougué Moustapha', position: 'Défenseur', detail: 'Défenseur central' },
  { number: 17, name: 'Seoulou Prince Elie', position: 'Défenseur', detail: 'Défenseur central' },
  { number: 19, name: 'Diomandé Jaurès Kevin', position: 'Défenseur', detail: 'Latéral gauche' },
  { number: 22, name: 'Koné Issouf Veratti', position: 'Défenseur', detail: 'Latéral droit' },
  { number: 23, name: 'Doumbia Mory', position: 'Défenseur', detail: 'Latéral gauche' },
  { number: 4, name: 'Dione Papa Amadou', position: 'Milieu', detail: 'Milieu' },
  { number: 10, name: 'Afful Seedorf Asanté', position: 'Milieu', detail: 'Milieu' },
  { number: 13, name: 'Diallo Idrissa', position: 'Milieu', detail: 'Milieu défensif' },
  { number: 14, name: 'Camara Mamadou', position: 'Milieu', detail: 'Milieu défensif' },
  { number: 21, name: 'Bastou Djibril', position: 'Milieu', detail: 'Milieu' },
  { number: 24, name: 'Diarrassouba Cheickh', position: 'Milieu', detail: 'Milieu défensif' },
  { number: 26, name: 'Gidami Ousman Youssouf', position: 'Milieu', detail: 'Milieu' },
  { number: 7, name: 'Doumbia Mory Ismael', position: 'Attaquant', detail: 'Ailier' },
  { number: 15, name: 'Gama Nasset Aurélien', position: 'Attaquant', detail: 'Ailier' },
  { number: 18, name: 'N’Guessan Blaikatchi Elvis', position: 'Attaquant', detail: 'Ailier' },
  { number: 9, name: 'Sanogo Hassan Aziz', position: 'Attaquant', detail: 'Attaquant' },
  { number: 11, name: 'Sangaré Daouda', position: 'Attaquant', detail: 'Attaquant' },
  { number: 25, name: 'Kamagaté Mory', position: 'Attaquant', detail: 'Attaquant' },
  { number: 28, name: 'Akala Christian', position: 'Attaquant', detail: 'Attaquant' },
  { number: 29, name: 'De La Celle Jean David', position: 'Attaquant', detail: 'Attaquant' },
]

// Effectif réel du FC San Pedro — site officiel du club (fcsanpedro.com,
// page « Joueurs · Ligue 1 »), avec taille, poids et date de naissance
// publiés. Valeurs manifestement fictives du site (123 cm, né le 01/01/1970)
// volontairement omises.
const REAL_FC_SAN_PEDRO_ROSTER: RealRosterEntry[] = [
  { number: 1, name: 'Ulrich Landry Kouassi', position: 'Gardien', detail: 'Gardien de but', height: 186, weight: 82, birthdate: '2005-01-21' },
  { number: 3, name: 'Bamba Goudousse', position: 'Défenseur', detail: 'Latéral droit', height: 177, weight: 72, birthdate: '2005-10-07' },
  { number: 3, name: 'Yoan Franck Amos', position: 'Défenseur', detail: 'Latéral gauche', height: 180, weight: 70, birthdate: '2003-03-09' },
  { number: 4, name: 'Touré Ibrahima', position: 'Défenseur', detail: 'Défenseur central', height: 170, weight: 65, birthdate: '2006-11-02' },
  { number: 21, name: 'Komara Oumar Farouk', position: 'Défenseur', detail: 'Défenseur central', weight: 85 },
  { number: 21, name: 'Diarrassouba Hamed Tidiane', position: 'Défenseur', detail: 'Latéral gauche', height: 170, weight: 65, birthdate: '2005-11-05' },
  { number: 26, name: 'Karamoko Mouhamadou', position: 'Défenseur', detail: 'Défenseur central', height: 184, weight: 72, birthdate: '2005-08-27' },
  { number: 29, name: 'Fofana Bangaly', position: 'Défenseur', detail: 'Latéral droit', height: 175, weight: 70, birthdate: '2005-02-05' },
  { number: 31, name: 'Traoré Mamadou', position: 'Défenseur', detail: 'Défenseur central', height: 180, weight: 69, birthdate: '2003-06-04' },
  { number: 5, name: 'Mohammed Saaba Gariba', position: 'Milieu', detail: 'Milieu défensif', height: 180, weight: 70, birthdate: '1990-10-12' },
  { number: 8, name: 'Sidibé Alpha Stéphane', position: 'Milieu', detail: 'Milieu offensif', height: 180, weight: 79, birthdate: '2004-11-03' },
  { number: 12, name: 'Koné Moussa', position: 'Milieu', detail: 'Milieu défensif', height: 175, weight: 65, birthdate: '2005-01-01' },
  { number: 13, name: 'Niambé Abi Kassi Théodor', position: 'Milieu', detail: 'Milieu offensif', height: 165, weight: 60, birthdate: '2005-12-20' },
  { number: 17, name: 'Wayou Constant', position: 'Milieu', detail: 'Milieu offensif', height: 182, weight: 71, birthdate: '1996-12-20' },
  { number: 19, name: 'Koffi Yao Wilfried', position: 'Milieu', detail: 'Milieu défensif', height: 178, weight: 67, birthdate: '2007-10-15' },
  { number: 36, name: 'Yao Amara Romaric', position: 'Milieu', detail: 'Milieu défensif', height: 185, weight: 65, birthdate: '2005-10-20' },
  { number: 32, name: 'Adjibi Mario', position: 'Milieu', detail: 'Poste non communiqué', height: 185, weight: 78, birthdate: '2004-10-24' },
  { number: 19, name: 'Hamed Alpha', position: 'Attaquant', detail: 'Ailier', height: 179, weight: 68, birthdate: '2005-01-01' },
  { number: 20, name: 'Doumbia Alassane', position: 'Attaquant', detail: 'Ailier', height: 170, weight: 85, birthdate: '2004-10-06' },
  { number: 9, name: 'Kamagaté Dramane', position: 'Attaquant', detail: 'Attaquant', height: 180, weight: 75, birthdate: '2005-05-01' },
  { number: 11, name: 'Dosso Issouf', position: 'Attaquant', detail: 'Attaquant', height: 183, weight: 73, birthdate: '2003-12-16' },
  { number: 24, name: 'Koffi Jean Ariel', position: 'Attaquant', detail: 'Attaquant', height: 180, weight: 72, birthdate: '2004-11-06' },
  { number: 34, name: 'Koné Inza', position: 'Attaquant', detail: 'Attaquant', height: 182, weight: 72, birthdate: '2005-12-30' },
]

// Effectif réel de l'AFAD Plateau — page « Notre équipe » du site officiel
// (afad.ci/equipe). Certains noms y sont tronqués à l'impression : complétés
// via les fiches joueurs afad.ci lorsqu'elles existent, sinon laissés tels
// que lisibles (sans deviner la fin du nom).
const REAL_AFAD_PLATEAU_ROSTER: RealRosterEntry[] = [
  { number: 1, name: 'Okahi Guy Franck', position: 'Gardien', detail: 'Gardien de but' },
  { number: 30, name: 'Sanguisso Nabi', position: 'Gardien', detail: 'Gardien de but' },
  { number: 31, name: 'Bamba Hamed', position: 'Gardien', detail: 'Gardien de but' },
  { number: 2, name: 'Sanogo Ismaila', position: 'Défenseur', detail: 'Défenseur' },
  { number: 3, name: 'Yoan Franck', position: 'Défenseur', detail: 'Défenseur' },
  { number: 4, name: 'Brégui Vianey', position: 'Défenseur', detail: 'Défenseur' },
  { number: 5, name: 'Koicou Jean', position: 'Défenseur', detail: 'Défenseur' },
  { number: 15, name: 'Banse Mamoudou', position: 'Défenseur', detail: 'Défenseur' },
  { number: 18, name: 'Bakayoko Yaya', position: 'Défenseur', detail: 'Défenseur' },
  { number: 25, name: 'Bamba Issiaka', position: 'Défenseur', detail: 'Défenseur' },
  { number: 27, name: 'Touré Yomi Junior', position: 'Défenseur', detail: 'Défenseur' },
  { number: 6, name: 'Touré Mohamed', position: 'Milieu', detail: 'Milieu' },
  { number: 8, name: 'Kacou Luc Stéphane', position: 'Milieu', detail: 'Milieu' },
  { number: 10, name: 'Coulibaly Sanga Topio', position: 'Milieu', detail: 'Milieu' },
  { number: 11, name: 'Kouadio Fulgence', position: 'Milieu', detail: 'Milieu' },
  { number: 16, name: 'Adjavoin Kossi Jude', position: 'Milieu', detail: 'Milieu' },
  { number: 18, name: 'Kouassi Koffi', position: 'Milieu', detail: 'Milieu' },
  { number: 20, name: 'Koné Ibrahim Riqui', position: 'Milieu', detail: 'Milieu' },
  { number: 22, name: 'Lagoue Tiemoko Junior', position: 'Milieu', detail: 'Milieu' },
  { number: 7, name: 'Fofana Soulaye', position: 'Attaquant', detail: 'Attaquant' },
  { number: 12, name: 'Agbo-Panzo Sedjro Steve Junior', position: 'Attaquant', detail: 'Attaquant' },
  { number: 13, name: 'Koné Adam', position: 'Attaquant', detail: 'Attaquant' },
  { number: 14, name: 'Traoré Sidiki', position: 'Attaquant', detail: 'Attaquant' },
  { number: 28, name: 'Zehi Emmanuel', position: 'Attaquant', detail: 'Attaquant' },
  { number: 29, name: 'Jarju Kalilu', position: 'Attaquant', detail: 'Attaquant' },
]

const REAL_ROSTERS: Record<string, RealRosterEntry[]> = {
  'ASEC Mimosas': REAL_ASEC_MIMOSAS_ROSTER,
  'Yakro FC': REAL_YAKRO_FC_ROSTER,
  'FC San Pedro': REAL_FC_SAN_PEDRO_ROSTER,
  'AFAD Plateau': REAL_AFAD_PLATEAU_ROSTER,
}

type BasePlayer = Omit<Player,
  'height' | 'weight' | 'preferredFoot' | 'contractUntil' | 'preferredPositions' |
  'currentAbilityStars' | 'potentialAbilityStars' | 'personality' | 'statusFlags' |
  'attributes' | 'traits' | 'scoutReport' | 'seasonStats'>

// Seuls les joueurs réels (effectifs officiels publiés par les clubs, voir
// REAL_ROSTERS) figurent sur la plateforme : un club sans effectif réel
// connu n'a aucun joueur plutôt que des joueurs inventés. Date de
// naissance vide tant que le club ne l'a pas publiée. Les statistiques
// partent de zéro et sont calculées plus bas à partir des matchs réels.
const basePlayers: BasePlayer[] = clubs.flatMap((club, ci) => {
  const realRoster = REAL_ROSTERS[club.name] ?? []
  return realRoster.map((real, pi) => ({
    id: `player-${ci}-${pi}`,
    slug: `${slugify(real.name)}-${ci}${pi}`,
    name: real.name,
    photoSeed: `player-${ci}-${pi}`,
    position: real.position,
    positionDetail: real.detail,
    realMeasures: Boolean(real.height && real.weight && real.birthdate),
    clubId: club.id,
    gender: club.gender,
    birthdate: real.birthdate ?? '',
    nationality: '',
    fifId: `FIF-${(10000 + ci * 40 + pi).toString().padStart(6, '0')}`,
    licenseStatus: 'Valide' as const,
    squadNumber: real.number,
    realRoster: true,
    stats: { matches: 0, minutes: 0, goals: 0, assists: 0, yellow: 0, red: 0 },
    history: [{ clubId: club.id, from: 2026, to: null }],
    nationalSelections: [],
  }))
})

// ---------------------------------------------------------------------------
// Player scouting profile — attributs (1-20), contrat, valeur marchande,
// profil psychologique, historique de saisons. Généré de façon déterministe,
// dans l'esprit d'une fiche de recrutement d'un jeu de gestion.
// ---------------------------------------------------------------------------
const TECHNICAL_ATTRS = [
  'Centres', 'Contrôle de balle', 'Corners', 'Coups francs', 'Dribble', 'Finition',
  'Jeu de tête', 'Marquage', 'Passes', 'Penalty', 'Tacles', 'Technique', 'Tirs de loin',
  'Touches longues', 'Réflexes', 'Jeu au pied', 'Prise de balle aérienne', 'Un contre un',
] as const
const GK_ONLY_ATTRS = ['Réflexes', 'Jeu au pied', 'Prise de balle aérienne', 'Un contre un']

const MENTAL_ATTRS = [
  'Agressivité', 'Anticipation', 'Appels de balle', 'Collectif', 'Concentration', 'Courage',
  'Décisions', 'Détermination', 'Inspiration', 'Leadership', 'Placement', 'Sang-froid',
  'Vision du jeu', 'Volume de jeu',
] as const

const PHYSICAL_ATTRS = [
  'Accélération', 'Agilité', 'Détente verticale', 'Endurance', 'Équilibre', 'Puissance',
  'Qualités phys. nat.', 'Vitesse',
] as const

const HEIGHT_RANGE_BY_POSITION: Record<string, [number, number]> = {
  Gardien: [183, 199],
  Défenseur: [176, 196],
  Milieu: [168, 188],
  Attaquant: [170, 192],
}

export const KEY_ATTRS_BY_POSITION: Record<string, string[]> = {
  Gardien: ['Réflexes', 'Un contre un', 'Jeu au pied', 'Prise de balle aérienne', 'Placement', 'Concentration', 'Agilité'],
  Défenseur: ['Tacles', 'Marquage', 'Jeu de tête', 'Anticipation', 'Détermination', 'Puissance', 'Placement'],
  Milieu: ['Passes', 'Vision du jeu', 'Technique', 'Concentration', 'Volume de jeu', 'Endurance', 'Décisions'],
  Attaquant: ['Finition', 'Dribble', 'Jeu de tête', 'Sang-froid', 'Appels de balle', 'Accélération', 'Vitesse'],
}

const POSITION_ADJACENCY: Record<string, { position: string; range: [number, number] }[]> = {
  Gardien: [],
  Défenseur: [{ position: 'Milieu défensif', range: [8, 15] }],
  Milieu: [{ position: 'Défenseur', range: [6, 13] }, { position: 'Attaquant', range: [7, 14] }, { position: 'Milieu défensif', range: [10, 17] }],
  Attaquant: [{ position: 'Milieu', range: [7, 15] }, { position: 'Ailier', range: [9, 17] }],
}

const PERSONALITIES = [
  'Professionnel modèle', 'Déterminé', 'Ambitieux', 'Perfectionniste', 'Loyal', 'Équilibré',
  'Fougueux', 'Battant', 'Charismatique', 'Réservé', 'Volage', 'Capricieux',
]

const TRAITS_POOL: Record<string, string[]> = {
  Gardien: ['Sort dans les pieds de l’attaquant', 'Relance courte au pied', 'Balaie devant sa défense', 'Dégage systématiquement en touche', 'Joue en libéro'],
  Défenseur: ['Monte se joindre à l’attaque', 'Tacle glissé fréquent', 'Sort jouer le ballon au pied', 'Reste toujours devant sa défense', 'Frappe de loin à l’occasion'],
  Milieu: ['Joue en une touche', 'Tente des dribbles chaloupés', 'Vient chercher le ballon', 'Frappe souvent de loin', 'Distribue le jeu en éventail', 'Se déplace dans les espaces libres'],
  Attaquant: ['Tente sa chance de loin', 'Vient chercher le ballon', 'Se déplace dans les espaces libres', 'Frappe en premier temps', 'Aime les une-deux', 'Provoque le un contre un'],
}


function clampAttr(v: number) {
  return Math.max(1, Math.min(20, Math.round(v)))
}

function clampTier(v: number) {
  return Math.max(0, Math.min(100, Math.round(v)))
}

function genAttrValue(tier: number, isKey: boolean) {
  const center = Math.round((tier / 100) * 15) + 2
  const bonus = isKey ? rng.int(1, 4) : 0
  const noise = rng.int(-3, 3)
  return clampAttr(center + bonus + noise)
}

function ageFromBirthdate(birthdate: string) {
  const b = new Date(birthdate)
  let a = TODAY.getFullYear() - b.getFullYear()
  const m = TODAY.getMonth() - b.getMonth()
  if (m < 0 || (m === 0 && TODAY.getDate() < b.getDate())) a--
  return a
}

function growthHeadroom(age: number) {
  if (age <= 19) return 5
  if (age <= 22) return 3.5
  if (age <= 25) return 2
  if (age <= 29) return 0.5
  return 0
}

function starsFromRank(rank: number, count: number) {
  const pct = (rank + 1) / count
  if (pct <= 0.1) return 5
  if (pct <= 0.35) return 4
  if (pct <= 0.65) return 3
  if (pct <= 0.9) return 2
  return 1
}

function buildScoutingProfile(p: BasePlayer) {
  const age = p.birthdate ? ageFromBirthdate(p.birthdate) : 24
  const keyAttrs = KEY_ATTRS_BY_POSITION[p.position] ?? []
  // Contribution de référence (saisons passées) : p.stats est à zéro (saison à
  // venir non débutée), donc ce niveau est tiré indépendamment plutôt que
  // déduit des compteurs de la saison en cours.
  const careerGoalContribution = rng.int(0, 18)
  const tier = clampTier(rng.int(30, 88) + Math.min(12, careerGoalContribution) - 6)

  const technical: Record<string, number> = {}
  for (const attr of TECHNICAL_ATTRS) {
    const isGkAttr = GK_ONLY_ATTRS.includes(attr)
    if (p.position === 'Gardien') {
      technical[attr] = isGkAttr ? genAttrValue(tier, keyAttrs.includes(attr)) : clampAttr(rng.int(2, 9))
    } else {
      technical[attr] = isGkAttr ? clampAttr(rng.int(1, 6)) : genAttrValue(tier, keyAttrs.includes(attr))
    }
  }
  const mental: Record<string, number> = {}
  for (const attr of MENTAL_ATTRS) mental[attr] = genAttrValue(tier, keyAttrs.includes(attr))
  const physical: Record<string, number> = {}
  for (const attr of PHYSICAL_ATTRS) physical[attr] = genAttrValue(tier, keyAttrs.includes(attr))

  const preferredPositions: PositionFamiliarity[] = [{ position: p.position, familiarity: rng.int(18, 20) }]
  for (const adj of POSITION_ADJACENCY[p.position] ?? []) {
    if (rng.bool(0.55)) preferredPositions.push({ position: adj.position, familiarity: rng.int(adj.range[0], adj.range[1]) })
  }

  const contractYears = rng.int(0, 4)
  const contractDate = new Date(TODAY)
  contractDate.setFullYear(contractDate.getFullYear() + contractYears)
  contractDate.setMonth(rng.int(0, 11))
  contractDate.setDate(rng.int(1, 28))
  if (contractDate.getTime() <= TODAY.getTime()) contractDate.setFullYear(contractDate.getFullYear() + 1)
  const contractUntil = contractDate.toISOString().slice(0, 10)

  const [hMin, hMax] = HEIGHT_RANGE_BY_POSITION[p.position] ?? [170, 190]
  const height = rng.int(hMin, hMax)
  const weight = height - 100 + rng.int(-3, 6)
  const footRoll = rng.float()
  const preferredFoot: Player['preferredFoot'] = footRoll < 0.7 ? 'Droit' : footRoll < 0.94 ? 'Gauche' : 'Ambidextre'

  const personality = rng.pick(PERSONALITIES)
  const traits = rng.pickN(TRAITS_POOL[p.position] ?? [], rng.int(2, 4))

  const allAttrs = [...Object.entries(technical), ...Object.entries(mental), ...Object.entries(physical)]
  const sortedAttrs = [...allAttrs].sort((a, b) => b[1] - a[1])
  const pros = sortedAttrs.slice(0, 3).map(([k, v]) => `${k} (${v}/20)`)
  const cons = sortedAttrs.slice(-2).map(([k, v]) => `${k} (${v}/20)`)
  const scoutReport: ScoutReport = {
    pros,
    cons,
    summary: `Points forts confirmés en ${sortedAttrs[0][0].toLowerCase()} et ${sortedAttrs[1][0].toLowerCase()}. Axe de progression prioritaire : ${sortedAttrs[sortedAttrs.length - 1][0].toLowerCase()}.`,
  }

  // Aucune saison passée inventée : l'historique statistique ne contient que
  // les matchs réels, renseigné plus bas (applyRealClubStats).
  const seasonStats: SeasonStat[] = []
  const statusFlags: string[] = []

  return {
    height,
    weight,
    preferredFoot,
    contractUntil,
    preferredPositions,
    currentAbilityStars: 0,
    potentialAbilityStars: 0,
    personality,
    statusFlags,
    attributes: { technical, mental, physical } as PlayerAttributes,
    traits,
    scoutReport,
    seasonStats,
  }
}

const realMeasuresByPlayerId = new Map<string, RealRosterEntry>()
clubs.forEach((club, ci) => {
  REAL_ROSTERS[club.name]?.forEach((entry, pi) => realMeasuresByPlayerId.set(`player-${ci}-${pi}`, entry))
})

export const players: Player[] = basePlayers.map((p) => {
  const profile = buildScoutingProfile(p)
  const real = realMeasuresByPlayerId.get(p.id)
  return { ...p, ...profile, height: real?.height ?? profile.height, weight: real?.weight ?? profile.weight }
})

// Étoiles Niveau actuel / Potentiel — calculées par rang au sein de l'effectif du club.
for (const club of clubs) {
  const squad = players.filter((p) => p.clubId === club.id)
  const ranked = squad
    .map((p) => {
      const values = [...Object.values(p.attributes.technical), ...Object.values(p.attributes.mental), ...Object.values(p.attributes.physical)]
      const overall = values.reduce((a, b) => a + b, 0) / values.length
      const potential = Math.min(20, overall + (p.birthdate ? growthHeadroom(ageFromBirthdate(p.birthdate)) : 0))
      return { player: p, overall, potential }
    })
  const byOverall = [...ranked].sort((a, b) => b.overall - a.overall)
  const byPotential = [...ranked].sort((a, b) => b.potential - a.potential)
  byOverall.forEach((r, i) => { r.player.currentAbilityStars = starsFromRank(i, byOverall.length) })
  byPotential.forEach((r, i) => { r.player.potentialAbilityStars = starsFromRank(i, byPotential.length) })
}

/** Fiche joueur complète pour un joueur créé depuis le back-office ; le profil
 *  de jeu est généré de façon stable à partir de son identifiant. */
export function buildPlayerRecord(input: {
  id: string; name: string; clubId: string; position: Player['position']; positionDetail?: string
  squadNumber?: number; birthdate?: string; nationality?: string; height?: number; weight?: number
  preferredFoot?: Player['preferredFoot']; licenseStatus?: Player['licenseStatus']
}): Player {
  const club = clubs.find((c) => c.id === input.clubId)
  const base: BasePlayer = {
    id: input.id,
    slug: `${slugify(input.name)}-${input.id.slice(-4)}`,
    name: input.name,
    photoSeed: input.id,
    position: input.position,
    positionDetail: input.positionDetail || undefined,
    realMeasures: Boolean(input.height && input.weight && input.birthdate),
    clubId: input.clubId,
    gender: club?.gender ?? 'M',
    birthdate: input.birthdate ?? '',
    nationality: input.nationality ?? '',
    fifId: `FIF-${input.id.slice(-6).toUpperCase()}`,
    licenseStatus: input.licenseStatus ?? 'Valide',
    squadNumber: input.squadNumber,
    realRoster: true,
    stats: { matches: 0, minutes: 0, goals: 0, assists: 0, yellow: 0, red: 0 },
    history: [{ clubId: input.clubId, from: 2026, to: null }],
    nationalSelections: [],
  }
  const saved = rng
  rng = makeRng([...input.id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7))
  const profile = buildScoutingProfile(base)
  rng = saved
  return {
    ...base, ...profile,
    height: input.height ?? profile.height,
    weight: input.weight ?? profile.weight,
    preferredFoot: input.preferredFoot ?? profile.preferredFoot,
    seasonStats: [],
  }
}

function playersOf(clubId: string) {
  return players.filter((p) => p.clubId === clubId)
}

// ---------------------------------------------------------------------------
// Agents
// ---------------------------------------------------------------------------
// Agents : uniquement les agents licenciés réels, à renseigner depuis la liste
// officielle de la FIF.
export const agents: Agent[] = []

// ---------------------------------------------------------------------------
// National teams
// ---------------------------------------------------------------------------
export const nationalTeams: NationalTeam[] = [
  { id: 'nt-elephants', slug: 'elephants', name: 'Éléphants', gender: 'M', category: 'A', coachId: null, ranking: 29, // classement FIFA du 7 octobre 2026 (Connectionivoirienne, ami-sportif.com)
    honours: [{ title: 'Coupe d’Afrique des Nations', year: 2024 }, { title: 'Coupe d’Afrique des Nations', year: 2015 }, { title: 'Coupe d’Afrique des Nations', year: 1992 }], achievements: [] },
  { id: 'nt-elephantes', slug: 'elephantes', name: 'Éléphantes', gender: 'F', category: 'A', coachId: null, ranking: 72, // classement FIFA féminin de juin 2026 (ami-sportif.com), dernier publié
    honours: [], achievements: [] },
  { id: 'nt-u23', slug: 'u23', name: 'Éléphants U23', gender: 'M', category: 'U23', coachId: null, honours: [], achievements: [] },
  { id: 'nt-u20', slug: 'u20', name: 'Éléphants U20', gender: 'M', category: 'U20', coachId: null, honours: [], achievements: [] },
  { id: 'nt-u17', slug: 'u17', name: 'Éléphants U17', gender: 'M', category: 'U17', coachId: null, honours: [], achievements: [] },
  { id: 'nt-elephantes-u20', slug: 'elephantes-u20', name: 'Éléphantes U20', gender: 'F', category: 'U20', coachId: null, honours: [], achievements: [] },
  { id: 'nt-elephantes-u17', slug: 'elephantes-u17', name: 'Éléphantes U17', gender: 'F', category: 'U17', coachId: null, honours: [], achievements: [] },
  { id: 'nt-futsal', slug: 'futsal', name: 'Éléphants Futsal', gender: 'M', category: 'Futsal', coachId: null, honours: [], achievements: [] },
  { id: 'nt-beach', slug: 'beach-soccer', name: 'Éléphants Beach Soccer', gender: 'M', category: 'Beach Soccer', coachId: null, honours: [], achievements: [] },
]

// Palmarès : uniquement les titres réels listés ci-dessus.
for (const team of nationalTeams) {
  team.achievements = team.honours.map((h) => ({ competition: h.title, year: h.year, result: 'Champion' as const })).sort((a, b) => b.year - a.year)
}

// Effectifs des sélections autres que les Éléphants (dont la liste réelle
// est elephantsCallUp) : vides tant qu'aucune liste officielle n'a été
// renseignée — aucun joueur inventé ni sélection attribuée au hasard.
export const nationalSquads: Record<string, { playerId: string; caps: number; goals: number }[]> = {}

// ---------------------------------------------------------------------------
// Fédération — gouvernance (démonstration : ne représente aucune personne
// réelle ni aucune information officielle de la FIF)
// ---------------------------------------------------------------------------
export const commissions: Commission[] = [
  { id: 'com-competitions', slug: 'competitions', name: 'Commission des Compétitions', mission: 'Organise et supervise les championnats et coupes nationales, toutes catégories.' },
  { id: 'com-arbitrage', slug: 'arbitrage', name: 'Commission Centrale d’Arbitrage', mission: 'Forme, évalue et désigne les arbitres du football ivoirien.' },
  { id: 'com-discipline', slug: 'discipline', name: 'Commission de Discipline', mission: 'Instruit les dossiers disciplinaires et rend les décisions de sanction.' },
  { id: 'com-feminin', slug: 'football-feminin', name: 'Commission du Football Féminin', mission: 'Développe la pratique féminine à tous les niveaux.' },
  { id: 'com-medicale', slug: 'medicale', name: 'Commission Médicale', mission: 'Encadre la santé, la prévention et le suivi médical des acteurs du football.' },
  { id: 'com-marketing', slug: 'marketing-communication', name: 'Commission Marketing & Communication', mission: 'Gère l’image de la FIF et ses partenariats.' },
  { id: 'com-ethique', slug: 'ethique', name: 'Commission d’Éthique', mission: 'Veille au respect des principes d’intégrité et de bonne gouvernance.' },
  { id: 'com-statuts', slug: 'statuts-reglements', name: 'Commission des Statuts et Règlements', mission: 'Rédige et actualise les textes fédéraux.' },
  { id: 'com-formation', slug: 'formation', name: 'Commission de la Formation', mission: 'Pilote la FIF Academy et les parcours de certification des encadrants.' },
  { id: 'com-jeunes', slug: 'football-jeunes', name: 'Commission du Football des Jeunes', mission: 'Coordonne les filières de détection et les compétitions de jeunes.' },
]

export const federationDirections: { name: string; mission: string }[] = [
  { name: 'Direction Technique Nationale', mission: 'Pilote la politique technique fédérale : sélections nationales, formation des cadres et détection des talents.' },
  { name: 'Direction Administrative et Financière', mission: 'Gère le budget, la comptabilité et les ressources de la Fédération.' },
  { name: 'Direction des Compétitions', mission: 'Organise le calendrier, l’homologation des rencontres et le suivi administratif des championnats.' },
  { name: 'Direction de la Communication et du Digital', mission: 'Anime les canaux d’information officiels et la plateforme FIF Digital.' },
  { name: 'Direction du Football Féminin et des Jeunes', mission: 'Coordonne le développement de la pratique féminine et des filières jeunes.' },
  { name: 'Direction Juridique', mission: 'Assure la conformité des textes fédéraux et le suivi des contentieux.' },
]

export const federationMilestones: { year: number; event: string }[] = [
  { year: 1960, event: 'Naissance du football fédéral ivoirien avec l’indépendance de la Côte d’Ivoire.' },
  { year: 1965, event: 'Affiliation à la Confédération Africaine de Football (CAF) et à la FIFA.' },
  { year: 1992, event: 'Premier sacre continental des Éléphants, Coupe d’Afrique des Nations.' },
  { year: 2015, event: 'Deuxième sacre continental des Éléphants, Coupe d’Afrique des Nations en Guinée équatoriale.' },
  { year: 2022, event: 'Élection de Yacine Idriss Diallo à la présidence de la FIF (23 avril).' },
  { year: 2024, event: 'Troisième sacre continental des Éléphants, CAN 2023 disputée et remportée à domicile (février 2024).' },
  { year: 2026, event: 'Réélection de Yacine Idriss Diallo pour un second mandat (12 septembre, Yamoussoukro, 123 voix sur 149).' },
  { year: 2026, event: 'Lancement de FIF Digital Universe, la plateforme numérique de la FIF.' },
]

// ---------------------------------------------------------------------------
// Présidence et Comité exécutif réels — mandat 2026-2030, issus de
// l'Assemblée générale élective du 12 septembre 2026 (Fondation Félix
// Houphouët-Boigny, Yamoussoukro). Sources : Abidjan.net, APAnews,
// Connectionivoirienne, Pulse CI, KOACI, L'Intelligent d'Abidjan,
// Zappingmedias, Jeune Afrique, Wikipédia. Photos : aucune image inventée —
// ajouter un fichier dans /public/federation/ et renseigner photoUrl.
// ---------------------------------------------------------------------------
export const executiveCommitteeSourceNote = 'Liste « Unie pour la FIF » conduite par Yacine Idriss Diallo, élue par l’Assemblée générale élective du 12 septembre 2026 (24 candidatures au Comité exécutif jugées éligibles par la Commission électorale présidée par Me Kouamé Bi Iritie). Seuls les membres dont le nom a été confirmé par la presse figurent ici ; la répartition officielle des postes, hormis la 1re vice-présidence, n’a pas encore été publiée.'

const REAL_EXECUTIVE_COMMITTEE: { name: string; role: string; since: number; bio: string }[] = [
  { name: 'Malik Adam Francis Tohé', role: '1er Vice-Président', since: 2022, bio: 'Président du Club Omnisports de Korhogo (CO Korhogo). Un temps pressenti comme candidat à la présidence, il s’est retiré après un accord avec le président sortant (Comité exécutif du 30 juillet 2026) et a rejoint la liste « Unie pour la FIF », où il conserve la 1re vice-présidence.' },
  { name: 'Sié Abou Ouattara', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Colonel Mamadou Koné', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Salif Bictogo', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Yssouf Diabaté', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Abdoulaye Diabaté', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Issa Diabaté', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Anne-Marie Blandine N’Guessan', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduite sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Bamoudien Traoré', role: 'Membre du Comité exécutif', since: 2022, bio: 'Membre du Comité exécutif reconduit sur la liste « Unie pour la FIF » pour le mandat 2026-2030.' },
  { name: 'Noumandiez Doué', role: 'Membre du Comité exécutif', since: 2026, bio: 'Ancien arbitre international ivoirien, il fait son entrée au Comité exécutif avec la liste « Unie pour la FIF » en 2026.' },
  { name: 'Issouf Blaise Bamba', role: 'Membre du Comité exécutif', since: 2026, bio: 'Nouveau membre du Comité exécutif, élu sur la liste « Unie pour la FIF » en 2026.' },
  { name: 'Abdoulaye Diallo', role: 'Membre du Comité exécutif', since: 2026, bio: 'Fils de l’ancien président de la FIF Augustin Sidy Diallo, il fait son entrée au Comité exécutif avec la liste « Unie pour la FIF » en 2026.' },
  { name: 'Sylvie Touré', role: 'Membre du Comité exécutif', since: 2026, bio: 'Journaliste, directrice de la Communication au Cabinet du Premier ministre ; elle fait son entrée au Comité exécutif avec la liste « Unie pour la FIF » en 2026.' },
  { name: 'François Youl Sansan', role: 'Membre du Comité exécutif', since: 2026, bio: 'Nouveau membre du Comité exécutif, élu sur la liste « Unie pour la FIF » en 2026.' },
]

export const executiveCommittee: ExecutiveMember[] = REAL_EXECUTIVE_COMMITTEE.map((m, i) => ({
  id: `exec-${i}`,
  slug: slugify(m.name),
  name: m.name,
  role: m.role,
  commissionIds: [],
  since: m.since,
  bio: m.bio,
}))

// Membres du Comité exécutif 2022-2026 non reconduits sur la liste 2026.
export const executiveCommitteeDepartures = ['Bonaventure Kalou (ancien international)', 'Cyrielle Domoraud (ancienne internationale)', 'Hamed Ouattara', 'Armand Gohourou (directeur exécutif jusqu’au 31 décembre 2026)']

// Sources : Supersport CI (1er janvier 2027) et Mondialsport (17 et 31 décembre 2026) ; l'intérim de Pascal Deto vient de Mondialsport seul.
// Départ de Lounis Hattab : Supersport CI (28 et 29 décembre 2026) et Mondialsport (29 décembre 2026).
export const federationManagement: { text: string; article: string }[] = [
  { text: 'Désiré Armand Gohourou est directeur de cabinet du président de la FIF. Il a quitté la direction exécutive le 31 décembre 2026. Selon Mondialsport, Pascal Deto assure l’intérim à ce poste.', article: 'armand-gohourou-directeur-de-cabinet-du-president-de-la-fif' },
  { text: 'Lounis Hattab, directeur technique national depuis début 2025, quittera ses fonctions le 31 janvier 2027. La FIF a ouvert un appel à candidatures pour lui succéder.', article: 'lounis-hattab-quitte-la-direction-technique-nationale' },
]

export const presidentProfile = {
  name: 'Yacine Idriss Diallo',
  role: 'Président de la Fédération Ivoirienne de Football',
  since: 2022,
  photoSeed: 'yacine-idriss-diallo',
  photoUrl: '/federation/president/yacine-idriss-diallo-portrait.jpg' as string | undefined,
  heroImages: [
    '/federation/president/yacine-idriss-diallo-2.jpg',
    '/federation/president/yacine-idriss-diallo-3.jpg',
    '/federation/president/yacine-idriss-diallo-4.jpg',
  ],
  birth: 'Né le 1er octobre 1960 à Daloa (Côte d’Ivoire)',
  summary: 'Chef d’entreprise, ancien dirigeant de l’ASEC Mimosas et cofondateur de l’Académie de Football Amadou Diallo (AFAD), Yacine Idriss Diallo préside la FIF depuis le 23 avril 2022. Il a été réélu le 12 septembre 2026, seul candidat, avec 123 voix sur 149, pour un second mandat de quatre ans (2026-2030).',
  cv: [
    { year: 'Sept. 2026', label: 'Réélu président de la FIF (123 voix sur 149), seul candidat, pour un second mandat 2026-2030' },
    { year: 'Avril 2022', label: 'Élu président de la FIF au second tour (63 voix contre 61 pour Sory Diabaté ; Didier Drogba éliminé au 1er tour avec 21 voix)' },
    { year: '1984-2002', label: 'Vice-président de l’ASEC Mimosas' },
    { year: '—', label: 'Cofondateur de l’Académie de Football Amadou Diallo de Djékanou (AFAD)' },
    { year: '1983-1990', label: 'Conseiller technique, sous-directeur administratif et financier dans la fonction publique' },
    { year: '1980-1983', label: 'Président de l’Abidjan Université Club (AUC)' },
    { year: 'Formation', label: 'Maîtrise en mathématiques appliquées, option recherche opérationnelle' },
  ],
  record: [
    'Victoire des Éléphants à la CAN 2023, disputée en Côte d’Ivoire et remportée en février 2024.',
    'Qualification des Éléphants pour la Coupe du monde 2026.',
    'Chantiers de structuration des clubs, de formation et de développement des infrastructures.',
  ],
  programme: {
    name: 'Transformer pour durer',
    launched: 'Projet 2026-2030 présenté le 2 septembre 2026 au Sofitel Hôtel Ivoire d’Abidjan, en ouverture de la campagne',
    axes: [
      {
        title: 'Les clubs',
        points: [
          'Accompagner la professionnalisation des clubs : mieux structurés, mieux gérés et capables de générer leurs propres ressources.',
          'Autonomie financière à l’horizon 2030 : sortir de la dépendance aux seules subventions fédérales et faire émerger des modèles économiques propres.',
          'Hausse des subventions : Ligue 1 à 140 millions FCFA (au lieu de 100), Ligue 2 à 70 millions (au lieu de 50), Division 3 à 40 millions (au lieu de 30), groupements d’intérêt à 20 millions.',
          'Augmentation des droits TV reversés aux clubs.',
          'Inciter les dirigeants à diversifier leurs revenus et à accélérer leur transition numérique.',
        ],
      },
      {
        title: 'Les compétitions',
        points: [
          'Des championnats et des coupes plus attractifs, mieux organisés et davantage professionnalisés.',
          'Généralisation de la billetterie digitale, notamment pour sécuriser les guichets.',
          'Renforcement de la sécurité dans les stades et amélioration de l’expérience des supporters.',
          'Lancement de FIF TV : vitrine numérique du football ivoirien, diffusion des matchs et de contenus exclusifs sur tout le territoire.',
        ],
      },
      {
        title: 'La formation et la valorisation des talents',
        points: [
          'Renforcer le rôle de la Direction technique nationale (DTN) et la déployer dans les régions, sur tout le territoire.',
          'Développer les compétitions de jeunes.',
          'Améliorer le suivi médical et social des jeunes joueurs.',
          'Mieux accompagner les talents vers les championnats professionnels et les sélections nationales.',
        ],
      },
      {
        title: 'Le football féminin',
        points: [
          'Renforcer les compétitions féminines et développer les catégories de jeunes.',
          'Encourager la création de centres de formation spécialisés pour les filles.',
          'Créer une Ligue professionnelle féminine avant la fin du mandat.',
          'Subvention du football féminin portée à 15 millions FCFA (au lieu de 10).',
        ],
      },
      {
        title: 'La modernisation de la Fédération',
        points: [
          'Renforcer les mécanismes de contrôle interne et poursuivre la reddition des comptes.',
          'Améliorer la gouvernance et la formation des dirigeants.',
          'Objectif 2030 : une FIF plus moderne, plus transparente et plus efficace.',
        ],
      },
      {
        title: 'La recherche de la performance',
        points: [
          'Des sélections nationales plus performantes et des clubs ivoiriens plus compétitifs sur la scène africaine.',
          'Conduire les Éléphants vers un nouveau titre continental et de futures qualifications en Coupe du monde.',
          'Faire de l’excellence une culture et de la victoire une exigence.',
        ],
      },
    ],
  },
}

// Engagements du programme 2026-2030 « Transformer pour durer » — mandat
// débuté le 12 septembre 2026 : aucun avancement mesuré publié à ce jour.
export const presidentPromises: PresidentPromise[] = [
  { id: 'prom-1', title: 'Autonomie financière des clubs d’ici 2030', description: 'Permettre aux clubs ivoiriens d’atteindre l’autonomie financière d’ici 2030, afin qu’ils ne dépendent plus uniquement de la Fédération.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-2', title: 'Hausse des subventions aux clubs', description: 'Ligue 1 : 140 millions FCFA (au lieu de 100) ; Ligue 2 : 70 millions (au lieu de 50) ; Division 3 : 40 millions (au lieu de 30) ; groupements d’intérêt : 20 millions. Hausse des droits TV reversés aux clubs.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-3', title: 'Des compétitions plus attractives et professionnalisées', description: 'Championnats et coupes mieux organisés, plus attractifs et davantage professionnalisés ; meilleure expérience des supporters.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-4', title: 'Déployer la DTN dans les régions', description: 'Renforcer le rôle de la Direction technique nationale sur tout le territoire, développer les compétitions de jeunes et améliorer le suivi médical et social des jeunes joueurs.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-5', title: 'Créer une Ligue professionnelle féminine', description: 'Création avant la fin du mandat, avec le renforcement des compétitions féminines, des catégories de jeunes et des centres de formation pour les filles ; subvention du football féminin portée de 10 à 15 millions FCFA.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-6', title: 'Lancer FIF TV', description: 'Plateforme de diffusion des matchs et de contenus exclusifs, vitrine numérique du football ivoirien sur tout le territoire.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-7', title: 'Généraliser la billetterie digitale', description: 'Billetterie numérique pour moderniser l’accès aux stades et sécuriser les guichets.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-8', title: 'Renforcer la sécurité dans les stades', description: 'Renforcement de la sécurité dans les stades et amélioration de l’accueil des supporters.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-9', title: 'Une FIF plus moderne et transparente', description: 'Renforcer le contrôle interne, poursuivre la reddition des comptes, améliorer la gouvernance et la formation des dirigeants.', commissionId: '', progress: 0, status: 'Planifiée' },
  { id: 'prom-10', title: 'Un nouveau titre continental pour les Éléphants', description: 'Sélections plus performantes, clubs plus compétitifs sur la scène africaine, nouveau titre continental et futures qualifications en Coupe du monde.', commissionId: '', progress: 0, status: 'Planifiée' },
]

const docTitlesByOrg: Record<'FIF' | 'CAF' | 'FIFA', { title: string; category: string }[]> = {
  FIF: [
    { title: 'Statuts de la Fédération Ivoirienne de Football', category: 'Statuts' },
    { title: 'Règlement des Compétitions Nationales', category: 'Règlements' },
    { title: 'Règlement Disciplinaire', category: 'Règlements' },
    { title: 'Charte d’Éthique et de Bonne Gouvernance', category: 'Statuts' },
    { title: 'Procès-verbal de l’Assemblée Générale 2026', category: 'Procès-verbaux' },
    { title: 'Circulaire : Saison sportive 2025-2026', category: 'Circulaires' },
    { title: 'Rapport d’activité annuel', category: 'Rapports' },
    { title: 'Guide du dirigeant de club', category: 'Guides' },
  ],
  CAF: [
    { title: 'Statuts de la Confédération Africaine de Football', category: 'Statuts' },
    { title: 'Règlement de la Coupe d’Afrique des Nations', category: 'Règlements' },
    { title: 'Règlement des Interclubs CAF', category: 'Règlements' },
    { title: 'Code Disciplinaire CAF', category: 'Règlements' },
  ],
  FIFA: [
    { title: 'Statuts de la FIFA', category: 'Statuts' },
    { title: 'Lois du Jeu (IFAB)', category: 'Règlements' },
    { title: 'Règlement du Statut et du Transfert des Joueurs (RSTJ)', category: 'Règlements' },
    { title: 'Code de Discipline FIFA', category: 'Règlements' },
  ],
}
export const officialDocuments: OfficialDocument[] = (Object.keys(docTitlesByOrg) as Array<'FIF' | 'CAF' | 'FIFA'>).flatMap((org) =>
  docTitlesByOrg[org].map((doc, i) => ({
    id: `doc-${org}-${i}`,
    slug: `${slugify(doc.title)}-${org.toLowerCase()}`,
    title: doc.title,
    organization: org,
    category: doc.category,
    date: addDays(new Date('2026-06-01T00:00:00Z'), -rng.int(0, 700)).toISOString(),
    summary: `Document ${org}, catégorie « ${doc.category} ».`,
  })),
)

const transparencyItems: { title: string; category: TransparencyRecord['category']; summary: string; amount?: string }[] = [
  { title: 'Budget prévisionnel 2026', category: 'Budget', summary: 'Budget annuel voté en Assemblée Générale, détaillant les recettes fédérales et les postes de dépense.', amount: '4,2 Md FCFA' },
  { title: 'Exécution budgétaire : 1er semestre 2026', category: 'Budget', summary: 'Suivi semestriel de l’exécution du budget fédéral par grand poste.', amount: '1,9 Md FCFA' },
  { title: 'Rapport d’activité 2025', category: 'Rapport', summary: 'Bilan des actions menées par la Fédération sur l’exercice écoulé.' },
  { title: 'Rapport de gouvernance 2025', category: 'Rapport', summary: 'État des lieux de la gouvernance fédérale et des réformes engagées.' },
  { title: 'Décision : Homologation Ligue 1 2025-2026', category: 'Décision', summary: 'Décision du Comité Exécutif portant homologation du format de la Ligue 1.' },
  { title: 'Décision : Commission de Discipline, dossier n°14', category: 'Décision', summary: 'Décision disciplinaire rendue publique conformément au règlement.' },
  { title: 'Appel d’offres : Équipement des centres techniques régionaux', category: 'Appel d’offres', summary: 'Consultation ouverte pour la fourniture d’équipements sportifs aux centres régionaux.' },
  { title: 'Appel d’offres : Diffusion audiovisuelle Ligue 1', category: 'Appel d’offres', summary: 'Consultation pour les droits de diffusion des championnats nationaux.' },
  { title: 'Statistiques institutionnelles : Licences 2025-2026', category: 'Statistique institutionnelle', summary: 'Nombre de licences délivrées par catégorie et par district.' },
  { title: 'Statistiques institutionnelles : Clubs affiliés', category: 'Statistique institutionnelle', summary: 'Répartition des clubs affiliés par ligue et par région.' },
]
export const transparencyRecords: TransparencyRecord[] = transparencyItems.map((t, i) => ({
  id: `tr-${i}`,
  slug: `${slugify(t.title)}-${i}`,
  title: t.title,
  category: t.category,
  date: addDays(new Date('2026-07-01T00:00:00Z'), -rng.int(0, 500)).toISOString(),
  summary: t.summary,
  amount: t.amount,
}))

export function getCommission(slug: string) { return commissions.find((c) => c.slug === slug) }
export function getExecutiveMember(slug: string) { return executiveCommittee.find((m) => m.slug === slug) }
export function getDocument(slug: string) { return officialDocuments.find((d) => d.slug === slug) }
export function getTransparencyRecord(slug: string) { return transparencyRecords.find((t) => t.slug === slug) }

// ---------------------------------------------------------------------------
// Competitions
// ---------------------------------------------------------------------------
const proClubs = clubs.filter((c) => c.category === 'Professionnel')

// Participants : Ligue 1, Ligue 2, Division 3 et Super Coupe ont une liste
// officielle pour 2026-2027 ; les autres compétitions restent sans
// participants tant que la FIF ne les a pas publiés.
export const competitions: Competition[] = [
  { id: 'comp-l1', slug: 'ligue-1', name: 'Ligue 1', category: 'Seniors', practice: 'Professionnel', gender: 'M', season: '2026-2027', clubIds: proClubs.slice(0, 16).map((c) => c.id), format: 'Championnat, matchs aller-retour', logoInitials: 'L1' },
  { id: 'comp-l2', slug: 'ligue-2', name: 'Ligue 2', category: 'Seniors', practice: 'Professionnel', gender: 'M', season: '2026-2027', clubIds: proClubs.slice(16, 44).map((c) => c.id), format: '2 poules de 14 clubs, matchs aller-retour au sein de la poule', logoInitials: 'L2' },
  { id: 'comp-supercoupe', slug: 'supercoupe-felix-houphouet-boigny', name: 'Supercoupe Félix Houphouët-Boigny', category: 'Seniors', practice: 'Professionnel', gender: 'M', season: '2026-2027', clubIds: [], format: 'Match unique d’ouverture de saison entre le champion de Ligue 1 (ASEC Mimosas) et le vainqueur de la Coupe nationale (CO Korhogo). Édition 2026 jouée le 6 août 2026', logoInitials: 'SC' },
  { id: 'comp-coupe', slug: 'coupe-nationale', name: 'Coupe Nationale FIF', category: 'Seniors', practice: 'Professionnel', gender: 'M', season: '2026-2027', clubIds: [], format: 'Élimination directe. Début annoncé le 29 janvier 2027', logoInitials: 'CN' },
  { id: 'comp-super', slug: 'super-coupe', name: 'Super Coupe de Côte d’Ivoire', category: 'Seniors', practice: 'Professionnel', gender: 'M', season: '2026-2027', clubIds: ['ASEC Mimosas', 'CO Korhogo'].map((n) => proClubs.find((c) => c.name === n)!.id), format: 'Match unique. Le 6 août 2026 au Stade Félix Houphouët-Boigny : victoire de l’ASEC Mimosas face au CO Korhogo', logoInitials: 'SC' },
  { id: 'comp-d3', slug: 'championnat-national-amateur', name: 'Championnat National Amateur (D3)', category: 'Seniors', practice: 'Amateur', gender: 'M', season: '2026-2027', clubIds: D3_CLUB_IDS, format: '4 poules de 10 clubs. Début le 16 octobre 2026 à Korhogo', logoInitials: 'D3' },
  { id: 'comp-regional', slug: 'championnat-regional-d1', name: 'Championnat Régional D1', category: 'Seniors', practice: 'Amateur', gender: 'M', season: '2026-2027', clubIds: [], format: 'Championnat, matchs aller-retour. Début des compétitions régionales et de district le 8 janvier 2027 (calendrier FIF 2026-2027 relayé par l’AIP)', logoInitials: 'R1' },
  { id: 'comp-coupe-districts', slug: 'coupe-des-districts', name: 'Coupe des Districts FIF', category: 'Seniors', practice: 'Amateur', gender: 'M', season: '2026-2027', clubIds: [], format: 'Élimination directe. Début des compétitions régionales et de district le 8 janvier 2027 (calendrier FIF 2026-2027 relayé par l’AIP)', logoInitials: 'CD' },
  { id: 'comp-fem', slug: 'championnat-feminin', name: 'Championnat National Féminin', category: 'Féminin', practice: null, gender: 'F', season: '2026-2027', clubIds: [], format: 'Division 1. Poule unique de 12 clubs, matchs aller-retour (phase aller terminée le 27 décembre 2026) ; promus : Yamoussoukro FC et Jeunesse Olympic Club', logoInitials: 'CF' },
  { id: 'comp-coupe-fem', slug: 'coupe-feminine', name: 'Coupe Nationale Féminine', category: 'Féminin', practice: null, gender: 'F', season: '2026-2027', clubIds: [], format: 'Élimination directe', logoInitials: 'CF' },
  { id: 'comp-u20', slug: 'championnat-u20', name: 'Championnat National U20', category: 'Jeunes', practice: null, gender: 'M', season: '2026-2027', clubIds: [], format: 'Championnat', logoInitials: 'U20' },
  { id: 'comp-u17', slug: 'championnat-u17', name: 'Championnat National U17', category: 'Jeunes', practice: null, gender: 'M', season: '2026-2027', clubIds: [], format: 'Championnat. Début des compétitions Réserves et U17 le 3 octobre 2026 (calendrier FIF 2026-2027 relayé par l’AIP)', logoInitials: 'U17' },
  { id: 'comp-futsal', slug: 'futsal-elite', name: 'Futsal Élite', category: 'Futsal', practice: null, gender: 'M', season: '2026-2027', clubIds: [], format: 'Championnat', logoInitials: 'FE' },
  { id: 'comp-beach', slug: 'beach-soccer-national', name: 'Beach Soccer National', category: 'Beach Soccer', practice: null, gender: 'M', season: '2026-2027', clubIds: [], format: 'Tournoi', logoInitials: 'BS' },
]

for (const club of clubs) {
  club.competitionIds = competitions.filter((c) => c.clubIds.includes(club.id)).map((c) => c.id)
}

function competitionBySlug(slug: string) {
  return competitions.find((c) => c.slug === slug)
}

// ---------------------------------------------------------------------------
// Matches (past = results, future = calendar) + standings
// ---------------------------------------------------------------------------

// Uniquement des matchs réels : résultats confirmés et affiches officielles
// (voir realLigue1Matches et realLigue1UpcomingFixtures plus bas). Aucun
// calendrier, score ou événement n'est généré.
export const matches: Match[] = []

// Classements publiés : les résultats saisis sur le site sont encore incomplets
// (certains scores n'ont jamais été publiés), le classement calculé serait donc
// faux. Quand un classement complet a été publié, il est affiché tel quel, avec
// sa source. Colonnes : club, matchs joués, points, buts pour, buts contre,
// puis victoires / nuls / défaites quand la source les donne.
type PublishedRow = [club: string, played: number, points: number, goalsFor: number, goalsAgainst: number, won?: number, drawn?: number, lost?: number]
export interface PublishedStanding { asOf: string; source: string; rows: PublishedRow[] }
export const PUBLISHED_STANDINGS: Record<string, PublishedStanding> = {
  'comp-l1': {
    asOf: 'après la 11e journée (28 décembre 2026)',
    source: 'Classement après la 8e journée (LE COIN DU FOOT, Footlive, AIP), complété des résultats des 9e, 10e et 11e journées enregistrés sur le site ; il concorde avec le classement publié par ami-sportif.com après la 10e journée (21 décembre 2026) et avec les totaux donnés après la 11e (28 décembre 2026 : ASEC et Yakro FC 19 points, US Tchologo 9, Bouaké FC 14, CO Korhogo 8). Bouaké – Agboville et Tchologo – Zoman (9e journée, reportés) restent à jouer. Il concorde aussi avec les rangs publiés par Mondialsport après la 11e journée (28 décembre 2026 : AFAD 3e, ISCA 4e, Mouna 5e, SOA 6e, tous à 17 points). Ordre : points, différence de buts, buts marqués.',
    rows: [
      ['ASEC Mimosas', 11, 19, 13, 6, 5, 4, 2], ['Yakro FC', 11, 19, 12, 9, 5, 4, 2], ['AFAD Plateau', 11, 17, 13, 9, 4, 5, 2], ['ISCA Inova', 11, 17, 12, 10, 5, 2, 4],
      ['FC Mouna', 11, 17, 10, 8, 5, 2, 4], ['SOA', 11, 17, 11, 10, 5, 2, 4], ['FC San Pedro', 11, 16, 11, 8, 5, 1, 5], ['Stella Club', 11, 16, 13, 13, 4, 4, 3],
      ['Zoman FC', 10, 14, 8, 7, 3, 5, 2], ['Bouaké FC', 10, 14, 10, 10, 4, 2, 4], ['Stade d’Abidjan', 11, 14, 14, 15, 3, 5, 3], ['SOL FC', 11, 13, 14, 16, 3, 4, 4],
      ['ES Agboville', 10, 12, 10, 13, 3, 3, 4], ['US Tchologo', 10, 9, 8, 13, 1, 6, 3], ['OFC Adiaké', 11, 9, 7, 12, 2, 3, 6], ['CO Korhogo', 11, 8, 9, 16, 2, 2, 7],
    ],
  },

  'comp-l2|A': {
    asOf: 'après la 13e journée, fin de la phase aller (28 décembre 2026)',
    source: 'Rangs, points et différences de buts : visuel « Classement J13 — Poule A » publié par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Buts marqués et encaissés : classement officiel de la LFP après la 12e journée complété des résultats saisis, dont AS Athletic – Sirocco (2-1) ; il concorde ligne par ligne avec Global Sports Archive (31 décembre 2026).',
    rows: [
      ['SC Gagnoa', 13, 26, 19, 11, 8, 2, 3], ['FC OSA', 13, 24, 15, 10, 7, 3, 3], ['Africa Sports', 13, 21, 15, 11, 5, 6, 2], ['CO Bouaflé', 13, 21, 12, 11, 5, 6, 2],
      ['Denguélé FC', 13, 20, 16, 13, 6, 2, 5], ['AS Athletic', 13, 20, 17, 14, 6, 2, 5], ['Leader Foot', 13, 19, 19, 15, 5, 4, 4], ['Don Koff FC', 13, 18, 19, 18, 4, 6, 3],
      ['Leader SC Marcory', 13, 16, 10, 14, 4, 4, 5], ['JAC Angré', 13, 13, 17, 19, 3, 4, 6], ['Sirocco FC', 13, 13, 16, 20, 3, 4, 6], ['AS Divo', 13, 12, 11, 17, 3, 3, 7],
      ['Lanfiara FC', 13, 11, 9, 15, 2, 5, 6], ['AS Tanda', 13, 10, 7, 14, 1, 7, 5],
    ],
  },
  'comp-l2|B': {
    asOf: 'après la 13e journée, fin de la phase aller (29 décembre 2026)',
    source: 'Classement officiel de la LFP après la 12e journée, complété des résultats de la 13e ; il concorde avec le classement provisoire publié par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026), auquel s’ajoute ES Bingerville – RFC Aboisso (0-1). Matchs reportés d’Atlantis FC encore à jouer.',
    rows: [
      ['Siguilolo FC', 13, 26, 16, 9, 7, 5, 1], ['WAC', 13, 24, 15, 6, 7, 3, 3], ['LYS FC', 13, 19, 10, 9, 5, 4, 4], ['Nour FC', 13, 18, 17, 12, 5, 3, 5],
      ['2 Plateaux FC', 12, 18, 13, 9, 5, 3, 4], ['Issia Wazy', 12, 17, 9, 8, 4, 5, 3], ['Séwé Sport', 13, 16, 17, 18, 4, 4, 5], ['Agir FC', 12, 15, 10, 12, 4, 3, 5],
      ['RFC Aboisso', 12, 15, 8, 15, 4, 3, 5], ['Atlantis FC', 8, 14, 12, 7, 4, 2, 2], ['ES Bingerville', 13, 13, 7, 11, 3, 4, 6], ['JAC Zuénoula', 12, 13, 10, 17, 4, 1, 7],
      ['ESPI', 13, 13, 5, 13, 3, 4, 6], ['Racing Club Abidjan', 13, 12, 9, 12, 2, 6, 5],
    ],
  },
  'comp-d3|A': {
    asOf: 'après la 9e journée, fin de la phase aller (28 décembre 2026)',
    source: 'Classement de la poule A de Division 3 publié par Global Sports Archive (consulté le 31 décembre 2026), contrôlé avec les résultats saisis.',
    rows: [
      ['EFYM', 9, 20, 14, 7, 6, 2, 1],
      ['USC Bassam', 9, 18, 15, 9, 5, 3, 1],
      ['US Fermiers', 9, 16, 7, 3, 4, 4, 1],
      ['Espoir de Koumassi', 9, 12, 9, 12, 3, 3, 3],
      ['Ivoire Académie', 9, 11, 13, 11, 3, 2, 4],
      ['International Camdine', 9, 11, 9, 9, 2, 5, 2],
      ['FC Nafana', 9, 10, 6, 8, 2, 4, 3],
      ['Les Séraphins', 9, 9, 6, 10, 2, 3, 4],
      ['Cosmos FC', 9, 7, 10, 17, 2, 1, 6],
      ['Alliance de l’Indénié', 9, 6, 7, 10, 1, 3, 5],
    ],
  },
  'comp-d3|B': {
    asOf: 'après la 9e journée, fin de la phase aller (23 décembre 2026)',
    source: 'Classement de la poule B de Division 3 publié par Global Sports Archive (consulté le 31 décembre 2026), contrôlé avec les résultats saisis. Match en retard de la 1re journée encore à jouer : Satellite FC – ASPEA.',
    rows: [
      ['Casy Foot', 9, 22, 19, 10, 7, 1, 1],
      ['JCAT', 9, 16, 13, 6, 4, 4, 1],
      ['ASPEA', 8, 14, 9, 5, 4, 2, 2],
      ['Yopougon FC', 9, 13, 10, 10, 3, 4, 2],
      ['ASI d’Abengourou', 9, 12, 13, 11, 3, 3, 3],
      ['Magic System FC', 9, 10, 8, 11, 2, 4, 3],
      ['Satellite FC', 8, 8, 9, 11, 2, 2, 4],
      ['Sacraboutou', 9, 8, 6, 8, 1, 5, 3],
      ['Shadrac FC', 9, 8, 7, 11, 1, 5, 3],
      ['Songon FC', 9, 5, 5, 16, 1, 2, 6],
    ],
  },
  'comp-d3|C': {
    asOf: 'après la 9e journée, fin de la phase aller (29 décembre 2026)',
    source: 'Classement de la poule C de Division 3 publié par Global Sports Archive (consulté le 31 décembre 2026), contrôlé avec les résultats saisis.',
    rows: [
      ['G27 FC', 9, 17, 15, 6, 5, 2, 2],
      ['Max United FC', 9, 17, 17, 12, 5, 2, 2],
      ['Académie Tuo Football', 9, 16, 10, 5, 4, 4, 1],
      ['Réal d’Abobo', 9, 14, 10, 7, 4, 2, 3],
      ['Young Stallion ETK', 9, 14, 12, 11, 4, 2, 3],
      ['ASC Bouaké', 9, 14, 8, 10, 4, 2, 3],
      ['Espérance FC Bouaké', 9, 13, 14, 15, 3, 4, 2],
      ['Académie Diakité FC', 9, 10, 12, 14, 2, 4, 3],
      ['OC Taabo', 9, 4, 3, 9, 1, 1, 7],
      ['FC Bintanan', 9, 4, 7, 19, 1, 1, 7],
    ],
  },
  'comp-d3|D': {
    asOf: 'après la 9e journée, fin de la phase aller (24 décembre 2026)',
    source: 'Classement de la poule D de Division 3 publié par Global Sports Archive (consulté le 31 décembre 2026), contrôlé avec les résultats saisis.',
    rows: [
      ['Gemelos FC', 9, 21, 16, 4, 6, 3, 0],
      ['AS Lianes de Danané', 9, 18, 12, 4, 5, 3, 1],
      ['Gbalet Sport de Buyo', 9, 17, 7, 5, 5, 2, 2],
      ['RC Daloa', 9, 15, 10, 7, 4, 3, 2],
      ['ES Bafing', 9, 15, 6, 4, 4, 3, 2],
      ['Abondance Sport FC', 9, 11, 8, 11, 3, 2, 4],
      ['Marahoué FC', 9, 9, 7, 11, 3, 0, 6],
      ['Academy Kimbe', 9, 8, 10, 14, 2, 2, 5],
      ['ZT FC', 9, 7, 10, 12, 2, 1, 6],
      ['ASC Ouragahio', 9, 4, 3, 17, 1, 1, 7],
    ],
  },
}

export function publishedStandingFor(competitionId: string, group?: Club['group']): PublishedStanding | undefined {
  return PUBLISHED_STANDINGS[group ? `${competitionId}|${group}` : competitionId]
}

// Meilleurs buteurs publiés (les buteurs de nombreux matchs ne sont pas connus
// match par match, le décompte automatique serait incomplet).
export interface PublishedScorers { asOf: string; source: string; rows: [player: string, club: string, goals: number][] }
export const PUBLISHED_TOP_SCORERS: Record<string, PublishedScorers> = {
  'comp-l1': {
    asOf: 'novembre 2026',
    source: 'Classement des buteurs de Ligue 1 2026-2027 publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026).',
    rows: [['N’Guessan Michel', 'SOL FC', 6], ['Enoch Quaicoe', 'ISCA Inova', 3], ['Samaké N’Zé', 'Stade d’Abidjan', 3], ['Tia Béranger', 'Stella Club', 3], ['Ahmed Diomandé', 'Bouaké FC', 3]],
  },
  'comp-l2': {
    asOf: 'novembre 2026',
    source: 'Classement des buteurs de Ligue 2 2026-2027 (poules A et B) publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026).',
    rows: [['Koné Seydou Baky', 'SC Gagnoa', 5], ['Komenan Malick', '2 Plateaux FC', 5], ['Coulibaly A. Junior', 'LYS FC', 5], ['Soumahoro Ben', 'AS Athletic', 5], ['Babo Mahi T.', 'JAC Angré', 4]],
  },
}

// Compétitions dont les clubs ne sont pas encore fiches du site (championnat
// féminin) : classement et résultats publiés, affichés par nom de club.
export interface NamedStanding { asOf: string; source: string; rows: [club: string, played: number, points: number, goalDiff: number][] }
export const PUBLISHED_NAMED_STANDINGS: Record<string, NamedStanding> = {
  'comp-fem': {
    asOf: 'après le match en retard ASEC – Jeunesse (30 décembre 2026)',
    source: 'Visuel officiel « Championnat national football féminin 2026-2027 — Classement phase aller » publié par Mondialsport (« D1 Féminine : résultats & classement au terme de la 11è journée », 28 décembre 2026). Matchs joués selon la colonne « J » du visuel ; l’ASEC Mimosas comptait deux matchs de moins. Complété du match en retard de la 5e journée, Jeunesse – ASEC (0-6, 30 décembre 2026) ; 5 points d’avance pour l’ASEC, comme l’indique Mondialsport.',
    rows: [
      ['ASEC Mimosas', 10, 30, 47], ['Yakro FC', 11, 25, 18], ['Atletico FC', 11, 23, 24], ['Juventus FC', 10, 19, 4],
      ['Stella Club', 11, 19, 3], ['FC Mouna', 11, 17, 3], ['AGIR FC', 10, 16, 1], ['Jeunesse Olympic', 11, 14, -4],
      ['Sekala Sport', 11, 7, -15], ['Buyo FC', 11, 6, -12], ['CO Boni Achy', 11, 5, -27], ['Club Étoile Filante', 11, 4, -38],
    ],
  },
}
export interface NamedResult { home: string; homeScore: number; awayScore: number; away: string; detail?: string; confirmed: boolean }
export interface NamedRound { label: string; date?: string; venue?: string; source: string; results: NamedResult[] }
export const PUBLISHED_NAMED_RESULTS: Record<string, NamedRound[]> = {
  'comp-supercoupe': [
    {
      label: 'Finale 2026', date: '2026-08-06', venue: 'Stade Félix Houphouët-Boigny, Abidjan',
      source: 'Mondialsport (« Supercoupe Félix Houphouët-Boigny : l’ASEC Mimosas domine le COK et s’adjuge un 17è titre », 6 août 2026) et AIP (« L’ASEC Mimosas domine le CO Korhogo et remporte la Super coupe Félix Houphouët-Boigny ») ; 17e titre de l’ASEC dans la compétition.',
      results: [{ home: 'ASEC Mimosas', homeScore: 2, awayScore: 0, away: 'CO Korhogo', confirmed: true, detail: 'ASEC : Sou Olivier (54e, sur une passe de Bedi), Kevin Bakaré (90+4).' }],
    },
  ],
  'comp-fem': [
    {
      label: '5e journée (match en retard)', date: '2026-12-30', venue: 'Lycée scientifique de Yamoussoukro',
      source: 'Mondialsport (« D1 Féminine (5è J) : l’ASEC humilie Jeunesse FC », 30 décembre 2026), avec l’affiche de fin de match ; score et buts de Kayaba Tatiana repris par des supporters de l’ASEC Mimosas (Facebook).',
      results: [{ home: 'Jeunesse Olympic', homeScore: 0, awayScore: 6, away: 'ASEC Mimosas', confirmed: true, detail: 'ASEC : Kayaba Tatiana (8e, 32e, 82e), N’Dri Grâce (37e, 81e), Abbé Naomie (44e).' }],
    },
    {
      label: '11e journée (phase aller)', date: '2026-12-27',
      source: 'Visuel officiel « Résultats 11e journée — phase aller » publié par Mondialsport (28 décembre 2026) ; Yakro FC – Stella Club et ASEC – AGIR également titrés par Supersport CI (scores confirmés) ; les quatre autres scores sont ceux du visuel officiel.',
      results: [
        { home: 'Atletico FC', homeScore: 1, awayScore: 0, away: 'FC Mouna', confirmed: true },
        { home: 'Buyo FC', homeScore: 1, awayScore: 1, away: 'Sekala Sport', confirmed: true },
        { home: 'ASEC Mimosas', homeScore: 4, awayScore: 0, away: 'AGIR FC', confirmed: true },
        { home: 'Yakro FC', homeScore: 3, awayScore: 1, away: 'Stella Club', confirmed: true },
        { home: 'Club Étoile Filante', homeScore: 4, awayScore: 5, away: 'Juventus FC', confirmed: true },
        { home: 'Jeunesse Olympic', homeScore: 2, awayScore: 1, away: 'CO Boni Achy', confirmed: true },
      ],
    },
    {
      label: '1re journée', date: '2026-10-31', venue: 'Parc des Sports de Treichville',
      source: 'Supersport CI ; classement officiel de la 1re journée publié par Mondialsport (5 novembre 2026 : FC Mouna +3, Stella Club −3), cohérent avec ce score, et résultats de la 1re journée publiés par Mondialsport (Stella 1-4 FC Mouna).',
      results: [{ home: 'FC Mouna', homeScore: 4, awayScore: 1, away: 'Stella Club', confirmed: true }],
    },
    {
      label: 'Supercoupe féminine', date: '2026-10-30', venue: 'Parc des Sports de Treichville',
      source: 'Mondialsport (« L’ASEC terrasse Yamoussoukro et remporte la Supercoupe Féminine », 30 octobre 2026) et Supersport CI (meilleure joueuse : Kayaba Tatiana, ASEC).',
      results: [{ home: 'ASEC Mimosas', homeScore: 5, awayScore: 2, away: 'Yakro FC', confirmed: true, detail: 'ASEC : Brou Sopie (7e, 20e), Kayaba Tatiana (17e), Abbé Naomie (31e), Peace Ikediuba (75e) ; Yamoussoukro : Tra Lou Minouzan (9e), Gnoleba Grâce.' }],
    },
  ],
}

export function standingsFor(competitionId: string, group?: Club['group']): StandingRow[] {
  const comp = competitions.find((c) => c.id === competitionId)
  if (!comp) return []
  const published = publishedStandingFor(competitionId, group)
  if (published) {
    const rows: StandingRow[] = []
    for (const [name, played, points, goalsFor, goalsAgainst, won, drawn, lost] of published.rows) {
      const club = clubs.find((c) => c.name === name)
      if (!club) continue
      rows.push({ clubId: club.id, played, points, goalsFor, goalsAgainst, won: won ?? 0, drawn: drawn ?? 0, lost: lost ?? 0, wdlUnknown: won === undefined })
    }
    if (rows.length) return rows
  }
  const clubIds = group ? comp.clubIds.filter((id) => clubs.find((c) => c.id === id)?.group === group) : comp.clubIds
  const rows = new Map<string, StandingRow>()
  for (const clubId of clubIds) {
    rows.set(clubId, { clubId, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 })
  }
  for (const m of matches) {
    if (m.competitionId !== competitionId || m.status !== 'Terminé' || m.homeScore === null || m.awayScore === null) continue
    const home = rows.get(m.homeClubId)
    const away = rows.get(m.awayClubId)
    if (!home || !away) continue
    home.played++; away.played++
    home.goalsFor += m.homeScore; home.goalsAgainst += m.awayScore
    away.goalsFor += m.awayScore; away.goalsAgainst += m.homeScore
    if (m.homeScore > m.awayScore) { home.won++; home.points += 3; away.lost++ }
    else if (m.homeScore < m.awayScore) { away.won++; away.points += 3; home.lost++ }
    else { home.drawn++; away.drawn++; home.points++; away.points++ }
  }
  return [...rows.values()].sort((a, b) => b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst))
}

export function topScorersFor(competitionId: string) {
  const compMatches = matches.filter((m) => m.competitionId === competitionId)
  const tally = new Map<string, { goals: number; penalties: number }>()
  for (const m of compMatches) {
    for (const e of m.events) {
      if (e.type !== 'goal' || !e.playerId) continue
      const row = tally.get(e.playerId) ?? { goals: 0, penalties: 0 }
      row.goals++
      if (e.penalty) row.penalties++
      tally.set(e.playerId, row)
    }
  }
  return [...tally.entries()]
    .map(([playerId, row]) => ({ player: players.find((p) => p.id === playerId)!, ...row }))
    .filter((r) => r.player)
    .sort((a, b) => b.goals - a.goals)
    .slice(0, 10)
}

export function topAssistsFor(competitionId: string) {
  const comp = competitions.find((c) => c.id === competitionId)
  if (!comp) return []
  return comp.clubIds
    .flatMap((clubId) => players.filter((p) => p.clubId === clubId))
    .filter((p) => p.stats.assists > 0)
    .sort((a, b) => b.stats.assists - a.stats.assists)
    .slice(0, 10)
    .map((player) => ({ player, assists: player.stats.assists }))
}

export function refereesFor(competitionId: string) {
  const compMatches = matches.filter((m) => m.competitionId === competitionId)
  const tally = new Map<string, number>()
  for (const m of compMatches) if (m.refereeId) tally.set(m.refereeId, (tally.get(m.refereeId) ?? 0) + 1)
  return [...tally.entries()]
    .map(([refereeId, count]) => ({ referee: referees.find((r) => r.id === refereeId)!, count }))
    .filter((r) => r.referee)
    .sort((a, b) => b.count - a.count)
}

// ---------------------------------------------------------------------------
// Ligue 1 — résultats réels de la vraie Ligue 1 LONACI, journée par journée.
// Distinct du calendrier généré/fictif ci-dessus (qui reste utilisé pour la
// démonstration du direct, des classements complets, etc.) : ce bloc ne
// contient que des matchs réellement joués, confirmés par plusieurs sources
// de presse, ajoutés manuellement après chaque journée.
// ---------------------------------------------------------------------------
export interface RealLeagueMatchEvent {
  minute?: number
  type: 'goal' | 'yellow' | 'red'
  team: 'home' | 'away'
  player?: string
  assist?: string
}

export interface RealLeagueMatchSubstitution {
  team: 'home' | 'away'
  playerIn: string
  playerOut?: string
  minute?: number
}

export interface RealLeagueMatchReferee {
  name: string
  assistants?: string[]
  fourthOfficial?: string
  commissioner?: string
}

export interface RealLeagueMatchLineup {
  formation?: string
  startingXI: string[]
  /** Remplaçants inscrits sur la feuille de match (n'ont pas forcément joué). */
  bench?: string[]
  /** Détail de la feuille officielle : numéros, capitaine, gardiens. */
  players?: OfficialSheetSide['players']
  coach?: string
}

export interface RealLeagueMatch {
  slug: string
  competitionId: string
  matchday: number
  date: string
  venue?: string
  homeClub: string
  awayClub: string
  homeScore: number
  awayScore: number
  events: RealLeagueMatchEvent[]
  lineups?: { home: RealLeagueMatchLineup; away: RealLeagueMatchLineup }
  substitutions?: RealLeagueMatchSubstitution[]
  referee?: RealLeagueMatchReferee
  attendance?: number
  source: string
  /** false : score relayé par une seule source (affiché « à confirmer »). */
  scoreConfirmed?: boolean
  /** Heure du coup d'envoi (feuille de match officielle). */
  time?: string
  sheetSource?: string
}

export const realLigue1Matches: RealLeagueMatch[] = [
  {
    slug: 'l1-j1-yakro-fc-asec-mimosas',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-26',
    homeClub: 'Yakro FC',
    awayClub: 'ASEC Mimosas',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 33, type: 'goal', team: 'home', player: 'Doumbia Mory Ismael' }],
    source: 'Résultat réel confirmé par la presse ivoirienne (Afrique-sur7, Agence Ivoirienne de Presse) : le promu Yakro FC (Yamoussoukro FC) bat le champion en titre ASEC Mimosas pour la 1ère journée de Ligue 1 LONACI 2026-2027. Doumbia Mory (Mory Ismael Doumbia), ailier gauche international U20 ivoirien recruté à Sirocco FC, inscrit son premier but sous ses nouvelles couleurs.',
  },
  {
    slug: 'l1-j1-stade-dabidjan-fc-mouna',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-26',
    homeClub: 'Stade d’Abidjan',
    awayClub: 'FC Mouna',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel confirmé par la presse ivoirienne (Afrique-sur7) : match nul et vierge pour la 1ère journée de Ligue 1 LONACI 2026-2027.',
  },
  {
    slug: 'l1-j1-ofc-adiake-sol-fc',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'OFC Adiaké',
    awayClub: 'SOL FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé via Flashscore.fr (classement Ligue 1 2026-2027, Côte d’Ivoire) : victoire 1-0 de SOL FC pour la 1ère journée.',
  },
  {
    slug: 'l1-j1-bouake-fc-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'Bouaké FC',
    awayClub: 'AFAD Plateau',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé via Flashscore.fr (classement Ligue 1 2026-2027, Côte d’Ivoire) : victoire 2-1 de Bouaké FC pour la 1ère journée.',
  },
  {
    slug: 'l1-j1-fc-san-pedro-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'FC San Pedro',
    awayClub: 'Zoman FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé via Flashscore.fr (classement Ligue 1 2026-2027, Côte d’Ivoire) : victoire 1-0 de Zoman FC pour la 1ère journée.',
  },
  {
    slug: 'l1-j1-us-tchologo-isca-inova',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'US Tchologo',
    awayClub: 'ISCA Inova',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel confirmé via Flashscore.fr (classement Ligue 1 2026-2027, Côte d’Ivoire) : match nul et vierge pour la 1ère journée.',
  },
  {
    slug: 'l1-j1-soa-stella-club',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'SOA',
    awayClub: 'Stella Club',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé via Eurosport.fr (calendrier & résultats Ligue 1 2026-2027, Côte d’Ivoire) : victoire 2-1 de SOA pour la 1ère journée. Un premier relevé pris en cours de match (Flashscore.fr, 64e minute, 0-1) avait suggéré à tort une victoire de Stella Club ; SOA a renversé la situation en seconde période.',
  },
  {
    slug: 'l1-j1-co-korhogo-es-agboville',
    competitionId: 'comp-l1',
    matchday: 1,
    date: '2026-09-27',
    homeClub: 'CO Korhogo',
    awayClub: 'ES Agboville',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé via Eurosport.fr (calendrier & résultats Ligue 1 2026-2027, Côte d’Ivoire) : victoire 1-0 d’ES Agboville pour la 1ère journée.',
  },
  {
    slug: 'l1-j2-asec-mimosas-stella-club',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-04',
    homeClub: 'ASEC Mimosas',
    awayClub: 'Stella Club',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel confirmé par Supersport CI (« L’Asec et le Stella se neutralisent ») et DailySports : match nul et vierge pour la 2e journée de Ligue 1 LONACI 2026-2027.',
  },
  {
    slug: 'l1-j2-afad-plateau-soa',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-04',
    homeClub: 'AFAD Plateau',
    awayClub: 'SOA',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 1,
    awayScore: 1,
    events: [
      { minute: 10, type: 'goal', team: 'away', player: 'Traoré Idriss' },
      { minute: 41, type: 'goal', team: 'home', player: 'Kacou Stéphane' },
    ],
    source: 'Résultat réel confirmé par Supersport CI et Sofascore : match nul 1-1 pour la 2e journée ; buteurs selon Supersport CI.',
  },
  {
    slug: 'l1-j2-us-tchologo-fc-san-pedro',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-04',
    homeClub: 'US Tchologo',
    awayClub: 'FC San Pedro',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    homeScore: 0,
    awayScore: 2,
    events: [
      { minute: 8, type: 'goal', team: 'away', player: 'Koffi Wilfried' },
      { minute: 10, type: 'goal', team: 'away', player: 'Karamoko Alpha' },
    ],
    source: 'Résultat réel confirmé par Supersport CI et DailySports : victoire 2-0 du FC San Pedro à Korhogo pour la 2e journée.',
  },
  {
    slug: 'l1-j2-fc-mouna-yakro-fc',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-06',
    homeClub: 'FC Mouna',
    awayClub: 'Yakro FC',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 0,
    awayScore: 2,
    events: [
      { minute: 11, type: 'goal', team: 'away', player: 'Jaurès Diomandé' },
      { minute: 61, type: 'goal', team: 'away', player: 'Elvis N’guessan' },
    ],
    source: 'Résultat réel confirmé par Supersport CI (« Yamoussoukro FC surclasse Mouna ») et DailySports, 2e victoire en 2 matchs pour le promu Yakro FC (2e journée, lundi 6 octobre 2026 selon la feuille de match officielle).',
  },
  {
    slug: 'l1-j2-zoman-fc-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-05',
    homeClub: 'Zoman FC',
    awayClub: 'CO Korhogo',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home', player: 'Tre Degrange' }, { type: 'goal', team: 'away', player: 'Sanogo Ibrahim Moustapha' }],
    source: 'Résultat réel confirmé par Eurosport (score 1-1) et Sofascore ; match nul relayé par la presse ivoirienne, 2e journée, buteurs non communiqués. Buteurs selon Mondialsport (« Ligue 1 LONACI (2è J) : Zoman et le COK coupent la poire en deux »), 5 octobre 2026 : Tre Degrange pour Zoman, Sanogo Ibrahim Moustapha pour Korhogo.',
  },
  {
    slug: 'l1-j2-isca-inova-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-07',
    homeClub: 'ISCA Inova',
    awayClub: 'Bouaké FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Enoch Quaicoe' }],
    source: 'Score publié (Supersport CI, « ISCA au bout du suspense »). But d’Enoch Quaicoe en fin de match ; penalty de Bouaké FC arrêté à la 76e. Score confirmé par Footlive (fiche du club).',
  },
  {
    slug: 'l1-j2-sol-fc-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-15',
    homeClub: 'SOL FC',
    awayClub: 'Stade d’Abidjan',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 5,
    awayScore: 6,
    events: [{ minute: 7, type: 'goal', team: 'away', player: 'Romaric Ouattara' }, { minute: 13, type: 'goal', team: 'away', player: 'Alassane Coulibaly' }, { minute: 28, type: 'goal', team: 'home', player: 'Siaka Bamba' }, { minute: 34, type: 'goal', team: 'away', player: 'Djessan Bi Privat' }, { minute: 40, type: 'goal', team: 'away', player: 'Samaké N’Zé' }, { minute: 45, type: 'goal', team: 'home', player: 'N’Guessan Michel' }, { minute: 45, type: 'goal', team: 'home', player: 'N’Guessan Michel' }, { minute: 51, type: 'goal', team: 'home', player: 'N’Guessan Michel' }, { minute: 53, type: 'goal', team: 'away', player: 'Djessan Bi Privat' }, { minute: 81, type: 'goal', team: 'home', player: 'N’Guessan Michel' }, { minute: 93, type: 'goal', team: 'away', player: 'Samaké N’Zé' }],
    source: 'Résultat réel confirmé par Foot Africa (« Le Stade d’Abidjan renverse SOL FC dans un match fou à 11 buts »), ami-sportif.com (16 octobre 2026) et DailySports : match en retard de la 2e journée (reporté le 7 octobre), joué le jeudi 15 octobre 2026 à Bingerville. Buteurs selon Mondialsport (« Ligue 1 LONACI : Agboville domine Adiaké et s’installe sur le podium, le Stade s’offre SOL au terme d’un match spectaculaire »), 15 octobre 2026 : Romaric Ouattara (7e), Alassane Coulibaly (13e), Djessan Bi Privat (34e, 53e) et Samaké N’Zé (40e, 90+3) pour le Stade d’Abidjan ; quadruplé de Michel N’Guessan (45+1, 45+3, 51e, 81e) et Siaka Bamba (28e) pour SOL FC.',
  },
  {
    slug: 'l1-j2-es-agboville-ofc-adiake',
    competitionId: 'comp-l1',
    matchday: 2,
    date: '2026-10-15',
    homeClub: 'ES Agboville',
    awayClub: 'OFC Adiaké',
    venue: 'CNTF, Bingerville',
    homeScore: 2,
    awayScore: 1,
    events: [
      { minute: 5, type: 'goal', team: 'home', player: 'Yann Heddy Camus' },
      { minute: 45, type: 'goal', team: 'home', player: 'Paul Bouabré' },
      { type: 'goal', team: 'away' },
    ],
    source: 'Score publié par DailySports, « Agboville bat OFC Adiaké ». Match en retard de la 2e journée (reporté le 7 octobre), joué au CNTF de Bingerville après la 3e journée ; date exacte non communiquée (au plus tard le 15 octobre). Score et buteurs d’Agboville confirmés par Mondialsport (« Ligue 1 LONACI : Agboville domine Adiaké et s’installe sur le podium, le Stade s’offre SOL au terme d’un match spectaculaire »), 15 octobre 2026 : Yann Camus (5e) et Paul Bouabré (45e) ; buteur d’Adiaké non communiqué.',
  },
  {
    slug: 'l1-j4-yakro-fc-sol-fc',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-10-18',
    homeClub: 'Yakro FC',
    awayClub: 'SOL FC',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeScore: 1,
    awayScore: 1,
    events: [
      { minute: 45, type: 'goal', team: 'away', player: 'N’Guessan Michel' },
      { minute: 72, type: 'goal', team: 'home', player: 'Christian Akala' },
    ],
    source: 'Score publié (DailySports, « SOL et Yamoussoukro se partagent les points »). Michel Asso marque pour SOL FC dans le temps additionnel de la 1re période (45+3), Christian Akala égalise à la 72e. Score confirmé par Footlive (fiche du club). Buteur de SOL nommé N’Guessan Michel (45e) par Mondialsport (« Ligue 1 LONACI (4è J) : le Stade s’impose devant Zoman et prend les commandes, Yamoussoukro et SOL se neutralisent »), 19 octobre 2026 ; DailySports l’écrit « Michel Asso ».',
  },
  {
    slug: 'l1-j4-es-agboville-fc-mouna',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-10-19',
    homeClub: 'ES Agboville',
    awayClub: 'FC Mouna',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 89, type: 'goal', team: 'away', player: 'Kamara Aziz' }],
    source: 'Score publié (DailySports, « Mouna beat Agboville (1–0) »). But de Kamara Aziz à la 89e : première victoire de la saison pour FC Mouna, première défaite pour l’ES Agboville. Score confirmé par Footlive (fiche du club).',
  },
  {
    slug: 'l1-j4-zoman-fc-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-10-18',
    homeClub: 'Zoman FC',
    awayClub: 'Stade d’Abidjan',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 0,
    awayScore: 2,
    events: [
      { minute: 17, type: 'goal', team: 'away', player: 'Romaric Ouattara' },
      { minute: 82, type: 'goal', team: 'away' },
    ],
    source: 'Score publié (Supersport CI, « Ligue 1 (4ej) : Le Stade d’Abidjan domine Zoman FC (2-0) »). Ouverture du score de Romaric Ouattara à la 17e, but contre son camp à la 82e ; match joué le dimanche 18 octobre 2026. Score confirmé par Footlive (fiche du club).',
  },
  {
    slug: 'l1-j4-ofc-adiake-us-tchologo',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-10-20',
    homeClub: 'OFC Adiaké',
    awayClub: 'US Tchologo',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat confirmé par Sofascore et Foot Africa (match nul 0-0, 0-0 à la mi-temps), 4e journée, mardi 20 octobre 2026.',
  },
  {
    slug: 'l1-j5-fc-mouna-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-10-23',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'FC Mouna',
    awayClub: 'Zoman FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 13, type: 'goal', team: 'home', player: 'Toure Lamine' }],
    source: 'Score publié par Supersport CI, « Ligue 1 (5e journée) : Mouna enchaîne face à Zoman ». But de Touré Lamine en première période ; Zoman FC a manqué un penalty. Match joué le vendredi 23 octobre 2026. Score confirmé par Mondialsport (« Ligue 1 LONACI : le FC Mouna domine Zoman en ouverture de la 5è journée »), 23 octobre 2026 : Lamine Touré dit « Danjuma » (13e).',
  },
  {
    slug: 'l1-j5-sol-fc-es-agboville',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-10-24',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'SOL FC',
    awayClub: 'ES Agboville',
    homeScore: 1,
    awayScore: 2,
    events: [
      { type: 'goal', team: 'away', player: 'Habid Souleymane' },
      { type: 'goal', team: 'away', player: 'Yann Heddy Camus' },
      { minute: 80, type: 'goal', team: 'home', player: 'N’Guessan Michel' },
    ],
    source: 'Résultat confirmé par Sport-Ivoire (« OFC Adiaké 2-1 FC Bouaké, SOL FC 1-2 ES Agboville ») et Supersport CI (« Agboville renverse SOL FC ») : buts d’Habid Souleymane et de Yann Camus (orthographié « Yann Kamis » par Supersport CI) pour Agboville, N’Guessan Michel réduit l’écart à la 80e. 5e journée, samedi 24 octobre 2026.',
  },
  {
    slug: 'l1-j5-ofc-adiake-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-10-24',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'OFC Adiaké',
    awayClub: 'Bouaké FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 10, type: 'goal', team: 'home', player: 'Ouattara Bourahima' }, { minute: 21, type: 'goal', team: 'home', player: 'Toure Cheick Lamzi' }, { minute: 45, type: 'goal', team: 'away', player: 'Karamoko Aboubacar' }],
    source: 'Résultat confirmé par Sport-Ivoire (« OFC Adiaké 2-1 FC Bouaké ») et Supersport CI (« Adiaké décroche sa première victoire ») : buts d’Ouattara Bourahima (10e) et de Touré Cheick Lamzy (21e) ; buteur de Bouaké FC non communiqué. 5e journée, samedi 24 octobre 2026. Buteur de Bouaké FC selon Mondialsport (« Ligue 1 LONACI (5è J) : Agboville vient à bout de SOL et prend les commandes, Adiaké sort de la zone rouge »), 24 octobre 2026 : Karamoko Aboubacar (45+2).',
  },
  {
    slug: 'l1-j5-us-tchologo-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-10-25',
    time: '15:30',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    homeClub: 'US Tchologo',
    awayClub: 'Stade d’Abidjan',
    homeScore: 1,
    awayScore: 1,
    events: [
      { minute: 28, type: 'goal', team: 'home', player: 'Zouhoule Elvis (sur penalty)' },
      { minute: 90, type: 'goal', team: 'away', player: 'Coulibaly Alassane' },
    ],
    source: 'Score publié (Supersport CI, « Le Stade d’Abidjan et Tchologo se neutralisent (1-1) »). Buts de Zouhoulé Elvis (28e) et de Coulibaly Alassane (90+5e) ; équipes des buteurs déduites des effectifs (feuille de match officielle d’US Tchologo, buts antérieurs d’Alassane Coulibaly pour le Stade d’Abidjan). 5e journée, dimanche 25 octobre 2026. Score confirmé par Footlive (fiche du club).',
  },
  {
    slug: 'l1-j5-isca-inova-stella-club',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-10-25',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ISCA Inova',
    awayClub: 'Stella Club',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home', player: 'Tchoutchou Guy' }, { type: 'goal', team: 'away', player: 'Diarrassouba Drissa' }, { type: 'goal', team: 'away', player: 'Koné Abou' }],
    source: 'Score donné par les sites de résultats (Footlive, foot-actu, b-sport.info), aucun compte rendu de presse ivoirienne. 5e journée, dimanche 25 octobre 2026. Score confirmé par Mondialsport (« Ligue 1 LONACI (5è J) : le Stella s’offre ISCA »), 26 octobre 2026 : Diarrassouba Drissa et Koné Abou pour le Stella, Tchoutchou Guy pour ISCA.',
  },
  {
    slug: 'l1-j4-stella-club-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-11-05',
    time: '15:30',
    homeClub: 'Stella Club',
    awayClub: 'AFAD Plateau',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 45, type: 'goal', team: 'away', player: 'Benedict Minoungou' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (fiches des clubs). 4e journée, reprogrammée au jeudi 5 novembre 2026 (date et heure confirmées par le site officiel de l’ASEC pour ISCA – ASEC). Score confirmé par Mondialsport (« Ligue 1 LONACI (4è J) : le FC San Pedro fait chuter la SOA, Bouaké enfonce le COK, le Stella arrache le nul face à l’AFAD »), 5 novembre 2026 : Benedict Minoungou (45e) ouvre le score pour l’AFAD, le Stella égalise dans les dix dernières minutes (buteur non communiqué).',
  },
  {
    slug: 'l1-j4-bouake-fc-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-11-05',
    time: '15:30',
    homeClub: 'Bouaké FC',
    awayClub: 'CO Korhogo',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Diomandé Amed' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (fiches des clubs). 4e journée, reprogrammée au jeudi 5 novembre 2026 (date et heure confirmées par le site officiel de l’ASEC pour ISCA – ASEC). Score confirmé par Mondialsport (« Ligue 1 LONACI (4è J) : le FC San Pedro fait chuter la SOA, Bouaké enfonce le COK, le Stella arrache le nul face à l’AFAD »), 5 novembre 2026, qui cite une réalisation de Diomandé Amed ; auteur de l’autre but non communiqué.',
  },
  {
    slug: 'l1-j4-fc-san-pedro-soa',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-11-05',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San Pedro',
    homeClub: 'FC San Pedro',
    awayClub: 'SOA',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 70, type: 'goal', team: 'home', player: 'Camara Lamine' }],
    source: 'Score donné par Footlive (fiches des clubs). 4e journée, reprogrammée au jeudi 5 novembre 2026 (date et heure confirmées par le site officiel de l’ASEC pour ISCA – ASEC). Score confirmé par Mondialsport (« Ligue 1 LONACI (4è J) : le FC San Pedro fait chuter la SOA, Bouaké enfonce le COK, le Stella arrache le nul face à l’AFAD »), 5 novembre 2026 : but de Camara Lamine (70e), au stade Laurent Pokou.',
  },
  {
    slug: 'l1-j4-isca-inova-asec-mimosas',
    competitionId: 'comp-l1',
    matchday: 4,
    date: '2026-11-05',
    time: '18:00',
    venue: 'Stade olympique Alassane Ouattara, Ébimpé',
    homeClub: 'ISCA Inova',
    awayClub: 'ASEC Mimosas',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 47, type: 'goal', team: 'home', player: 'Quaicoé Enoch' }, { minute: 88, type: 'goal', team: 'away', player: 'Amany Armel' }],
    source: 'Score donné par Footlive (fiches des clubs). 4e journée, reprogrammée au jeudi 5 novembre 2026 (date et heure confirmées par le site officiel de l’ASEC pour ISCA – ASEC). Score confirmé par Mondialsport (« Ligue 1 LONACI : l’ASEC arrache le nul face à ISCA »), 6 novembre 2026 : Quaicoé Enoch (47e) pour ISCA, Amany Armel (88e) pour l’ASEC, au stade Alassane Ouattara d’Ebimpé.',
  },
  {
    slug: 'l1-j5-soa-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'SOA',
    awayClub: 'CO Korhogo',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 42, type: 'goal', team: 'home', player: 'Siaka Diakité' }, { minute: 90, type: 'goal', team: 'home', player: 'Traoré Idriss' }],
    source: 'Résultat confirmé par Sofascore (feuille de match : buts de Siaka Diakité à la 42e et d’Idrissa Traoré à la 90e, mi-temps 1-0), Sport-Ivoire (« Lonaci-5e journée en retard : L’ASEC Mimosas décolle enfin ! ») et Supersport CI (« La SOA prend provisoirement les commandes », qui indique 40e et 89e) ; la SOA prend la tête avec 10 points. Match en retard de la 5e journée, dimanche 1er novembre 2026. Le buteur « Idrissa Traoré » de Sofascore est écrit Traoré Idriss par Mondialsport (2 novembre 2026), comme pour ses autres buts de la saison.',
  },
  {
    slug: 'l1-j5-afad-plateau-yakro-fc',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade Félix Houphouët-Boigny, Abidjan',
    homeClub: 'AFAD Plateau',
    awayClub: 'Yakro FC',
    homeScore: 3,
    awayScore: 0,
    events: [{ minute: 17, type: 'goal', team: 'home', player: 'Konaté Rahamne' }, { minute: 27, type: 'goal', team: 'home', player: 'Minoungou Benedict' }, { minute: 81, type: 'goal', team: 'home', player: 'Jarju Kalilu' }],
    source: 'Résultat confirmé par Sport-Ivoire (« Lonaci-5e journée en retard : L’ASEC Mimosas décolle enfin ! ») et Supersport CI (« La SOA prend provisoirement les commandes ») : buts de Konaté Rahamne (17e), Minoungou Benedict (27e) et Jarju Kalilu (81e) ; première victoire de la saison pour l’AFAD. Match en retard de la 5e journée, dimanche 1er novembre 2026.',
  },
  {
    slug: 'l1-j5-asec-mimosas-fc-san-pedro',
    competitionId: 'comp-l1',
    matchday: 5,
    date: '2026-11-01',
    time: '18:00',
    venue: 'Stade Félix Houphouët-Boigny, Abidjan',
    homeClub: 'ASEC Mimosas',
    awayClub: 'FC San Pedro',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 14, type: 'goal', team: 'home', player: 'Gnaoré Serge' }, { minute: 65, type: 'goal', team: 'home', player: 'Gobehi Cédric' }],
    source: 'Résultat confirmé par Sport-Ivoire (« Lonaci-5e journée en retard : L’ASEC Mimosas décolle enfin ! ») et Supersport CI (« L’ASEC signe sa première victoire ») : buts de Gnaoré Serge (14e) et Gobehi Cédric (65e) ; première victoire de la saison pour l’ASEC. Match en retard de la 5e journée, dimanche 1er novembre 2026.',
  },




  {
    slug: 'l1-j3-asec-mimosas-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-10',
    homeClub: 'ASEC Mimosas',
    awayClub: 'AFAD Plateau',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }, { minute: 85, type: 'goal', team: 'home', player: 'Kevin Bakaré' }],
    source: 'Résultat réel confirmé par DailySports et Supersport CI : l’AFAD ouvre le score, Kevin Bakaré égalise à la 85e (3e journée). Stade non confirmé (Ebimpé ou Félix Houphouët-Boigny selon les sources).',
  },
  {
    slug: 'l1-j3-bouake-fc-fc-san-pedro',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-10',
    homeClub: 'Bouaké FC',
    awayClub: 'FC San Pedro',
    venue: 'Stade de la Paix, Bouaké',
    homeScore: 0,
    awayScore: 3,
    events: [{ minute: 19, type: 'goal', team: 'away', player: 'Dosso Issouf' }, { minute: 39, type: 'goal', team: 'away', player: 'Karamoko Alpha' }, { minute: 89, type: 'goal', team: 'away', player: 'Aby Kassi Théo' }],
    source: 'Résultat réel confirmé par Sport-Ivoire et ami-sportif.com (« le FC San Pedro brille ») : victoire 3-0 du FC San Pedro à Bouaké (3e journée). Buteurs selon Mondialsport (« Ligue 1 LONACI (3è J) : le FC San Pedro humilie Bouaké FC »), 10 octobre 2026 : Dosso Issouf (19e), Karamoko Alpha (39e) et Aby Kassi Théo (89e).',
  },
  {
    slug: 'l1-j3-stade-d-abidjan-es-agboville',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-10',
    homeClub: 'Stade d’Abidjan',
    awayClub: 'ES Agboville',
    homeScore: 1,
    awayScore: 1,
    venue: 'CNTF, Bingerville',
    events: [{ minute: 7, type: 'goal', team: 'home', player: 'Koné Khalil' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel confirmé par Sport-Ivoire et le compte rendu de la 3e journée (ami-sportif.com / Le Patriote) : nul 1-1 au CNTF de Bingerville, Koné Khalil ouvre le score à la 7e minute pour le Stade d’Abidjan. Match joué le samedi 10 octobre.',
  },
  {
    slug: 'l2-j2-leader-sc-marcory-leader-foot',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'Leader SC Marcory',
    awayClub: 'Leader Foot',
    venue: 'Stade Robert Champroux, Marcory',
    homeScore: 0,
    awayScore: 3,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-sirocco-fc-fc-osa',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'Sirocco FC',
    awayClub: 'FC OSA',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-as-tanda-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-12',
    homeClub: 'AS Tanda',
    awayClub: 'SC Gagnoa',
    venue: 'Parc des Sports de Treichville',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-co-bouafle-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-09',
    homeClub: 'CO Bouaflé',
    awayClub: 'Denguélé FC',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeScore: 3,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : le CO Bouaflé domine l’AS Denguélé en ouverture de la 2è journée », 9 octobre 2026, et résultats complets de la 2è journée, 14 octobre 2026) ; seul score compatible avec les buts du classement officiel de la LFP après la 12e journée. ami-sportif.com et Foot Africa (13 octobre 2026) donnaient 4-3.',
  },
  {
    slug: 'l2-j2-lanfiara-fc-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-10',
    homeClub: 'Lanfiara FC',
    awayClub: 'Don Koff FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-jac-angre-as-athletic',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-10',
    homeClub: 'JAC Angré',
    awayClub: 'AS Athletic',
    venue: 'Parc des Sports de Treichville',
    homeScore: 2,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-issia-wazy-wac',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-10',
    homeClub: 'Issia Wazy',
    awayClub: 'WAC',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026).',
  },
  {
    slug: 'l2-j2-lys-fc-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'LYS FC',
    awayClub: 'Séwé Sport',
    homeScore: 3,
    awayScore: 2,
    events: [{ minute: 25, type: 'goal', team: 'home', player: 'Abdul' }, { minute: 61, type: 'goal', team: 'home', player: 'Lasme' }, { minute: 91, type: 'goal', team: 'home', player: 'Mohamed' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026). Buteurs du LYS selon Mondialsport (« Ligue 2 : l’Africa renverse Divo, LYS enchaîne face au Séwé, Nour FC écrase ESPI », 12 octobre 2026) : Abdul (25e), Lasme (61e) et Mohamed (90+1, prénom selon l’affiche du club).',
  },
  {
    slug: 'l2-j2-nour-fc-espi',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'Nour FC',
    awayClub: 'ESPI',
    homeScore: 4,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026). Ordre domicile/extérieur et date selon le compte rendu de presse.',
  },
  {
    slug: 'l2-j2-rfc-aboisso-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'RFC Aboisso',
    awayClub: 'Racing Club Abidjan',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026). Ordre domicile/extérieur et date selon le compte rendu de presse.',
  },
  {
    slug: 'l2-j2-2-plateaux-fc-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: '2 Plateaux FC',
    awayClub: 'JAC Zuénoula',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026). Date selon le compte rendu de presse.',
  },
  {
    slug: 'l2-j2-agir-fc-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'Agir FC',
    awayClub: 'ES Bingerville',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Résultat réel de la 2e journée de Ligue 2, relayé par ami-sportif.com et Foot Africa (13 octobre 2026). Date selon le compte rendu de presse.',
  },
  {
    slug: 'l2-j2-as-divo-africa-sports',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-11',
    homeClub: 'AS Divo',
    awayClub: 'Africa Sports',
    venue: 'Stade Katchaban Chafik, Divo',
    homeScore: 1,
    awayScore: 3,
    events: [{ minute: 6, type: 'goal', team: 'home' }, { minute: 20, type: 'goal', team: 'away', player: 'Koffi N’Dah' }, { minute: 40, type: 'goal', team: 'away', player: 'Yohou Boris' }, { minute: 49, type: 'goal', team: 'away', player: 'Yohou Boris' }],
    source: 'Résultat réel confirmé par Supersport CI, ami-sportif.com et Foot Africa : Divo ouvre le score à la 6e minute, l’Africa Sports s’impose 3-1 (2e journée, poule A). Buteurs de l’Africa selon Mondialsport (« Ligue 2 : l’Africa renverse Divo, LYS enchaîne face au Séwé, Nour FC écrase ESPI », 12 octobre 2026) : Koffi N’Dah (20e) et doublé de Yohou Boris (40e, 49e).',
  },
  {
    slug: 'l2-j2-atlantis-fc-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 2,
    date: '2026-10-13',
    homeClub: 'Atlantis FC',
    awayClub: 'Siguilolo FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Le Patriote, « Le journal de la Ligue 2, 2e journée ». Match prévu le mardi 13 octobre 2026. Score confirmé par Mondialsport (« Ligue 2 (2è J) : le Sporting Club de Gagnoa et LYS dominent les débats (résultats & classements) », 14 octobre 2026).',
  },
  {
    slug: 'l2-j3-africa-sports-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-17',
    homeClub: 'Africa Sports',
    awayClub: 'SC Gagnoa',
    venue: 'Stade Robert Champroux, Marcory',
    homeScore: 3,
    awayScore: 1,
    events: [{ minute: 6, type: 'goal', team: 'away' }, { minute: 57, type: 'goal', team: 'home', player: 'Yohou Boris' }, { minute: 71, type: 'goal', team: 'home', player: 'Teddy Maé' }, { type: 'red', team: 'home', player: 'Logbo Yannick' }, { minute: 86, type: 'goal', team: 'home', player: 'Teddy Maé' }],
    source: 'Score publié par Foot Africa, « L’Africa Sports renverse le Sporting Club de Gagnoa ». Match joué le samedi 17 octobre 2026 à 18h00 (feuille de match officielle LFP) ; Gagnoa ouvre le score par Yao Koiame, doublé de Teddy Maé (71e, 82e). Score confirmé par Mondialsport (« Ligue 2 : l’Africa renverse Gagnoa et prend les commandes de la poule A », 17 octobre 2026) : ouverture du score du SC Gagnoa à la 6e minute (attribuée à N’Guessan Moïse par Mondialsport, à Yao Koiame par la première source : buteur à vérifier), égalisation de Yohou Boris (57e), doublé de Teddy Maé (71e, 86e) ; expulsion de Logbo Yannick (Africa Sports).',
  },
  {
    slug: 'l2-j4-africa-sports-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-24',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Africa Sports',
    awayClub: 'Denguélé FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 8, type: 'goal', team: 'away', player: 'Bissouma' }, { minute: 17, type: 'goal', team: 'away', player: 'Goua Bi Marc' }],
    source: 'Résultat confirmé par Supersport CI (« Denguélé inflige à l’Africa sa première défaite de la saison »), ami-sportif.com et L’Infodrome. Ligue 2, poule A, 4e journée, samedi 24 octobre 2026 au Stade Robert Champroux. Buts de Bissouma (8e) et Goua Bi (17e). Buteurs confirmés par Mondialsport (« Ligue 2 : l’AS Denguélé fait chuter l’Africa », 24 octobre 2026) : Bissouma (8e) et Goua Bi Marc (17e).',
  },
  {
    slug: 'l2-j4-jac-angre-fc-osa',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-23',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'JAC Angré',
    awayClub: 'FC OSA',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 29, type: 'goal', team: 'away', player: 'Koné Ali Djinan' }],
    source: 'Résultat confirmé par ami-sportif.com (« JAC d’Angré 0-1 FC OSA ») et Supersport CI (« Ligue 2 (4e journée) : OSA reste invaincu ») : but de Koné Ali Djinan (29e). Poule A, vendredi 23 octobre 2026.',
  },
  {
    slug: 'l2-j4-sc-gagnoa-leader-foot',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-25',
    homeClub: 'SC Gagnoa',
    awayClub: 'Leader Foot',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026. Poule A, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date exacte non communiquée) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : l’AS Denguélé fait chuter l’Africa », 24 octobre 2026).',
  },
  {
    slug: 'l2-j4-as-divo-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-24',
    homeClub: 'AS Divo',
    awayClub: 'Don Koff FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 50, type: 'goal', team: 'home' }, { minute: 86, type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026. Poule A, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date selon Mondialsport) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-leader-sc-marcory-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-25',
    homeClub: 'Leader SC Marcory',
    awayClub: 'Lanfiara FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026. Poule A, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date exacte non communiquée) ; buteurs non communiqués. Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026) donne 1-1, mais le classement officiel de la LFP après la 12e journée ne concorde qu’avec le 1-0. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-co-bouafle-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-25',
    homeClub: 'CO Bouaflé',
    awayClub: 'Sirocco FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026. Poule A, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date exacte non communiquée) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026).',
  },
  {
    slug: 'l2-j4-2-plateaux-fc-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-23',
    homeClub: '2 Plateaux FC',
    awayClub: 'Racing Club Abidjan',
    homeScore: 3,
    awayScore: 1,
    events: [{ minute: 37, type: 'goal', team: 'away', player: 'Diabaté Harafat' }, { minute: 55, type: 'goal', team: 'home', player: 'Malick Souleymane' }, { minute: 57, type: 'goal', team: 'home', player: 'Yves Kodire' }, { minute: 62, type: 'goal', team: 'home', player: 'Hema Fousseyne' }],
    source: 'Résultat confirmé par ami-sportif.com (« 2 Plateau FC 3-1 Racing Club d’Abidjan ») et Supersport CI (« le Racing ne gagne toujours pas »). Poule B, vendredi 23 octobre 2026. Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-agir-fc-rfc-aboisso',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-25',
    homeClub: 'Agir FC',
    awayClub: 'RFC Aboisso',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 45, type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026. Poule B, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date exacte non communiquée) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-atlantis-fc-espi',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-24',
    homeClub: 'Atlantis FC',
    awayClub: 'ESPI',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 11, type: 'goal', team: 'home' }, { minute: 64, type: 'goal', team: 'home' }],
    source: 'Score publié par ami-sportif.com, « Ligue 2 Côte d’Ivoire 2026-2027 : résultats de la 4e journée », 26 octobre 2026 : « Atlantis FC 2-0 ESP Issia », c’est-à-dire l’ESPI. Poule B, 4e journée, jouée le week-end des 24 et 25 octobre 2026 (date selon Mondialsport) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; 64e sur penalty ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-fc-osa-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-10-31',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'FC OSA',
    awayClub: 'Leader SC Marcory',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 24, type: 'goal', team: 'away', player: 'Traoré Haziz' }, { minute: 43, type: 'goal', team: 'home', player: 'Koné Ali Djinan' }, { minute: 90, type: 'goal', team: 'home', player: 'Ballo Assoumane' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (5e journée) : OSA et 2 Plateaux FC irrésistibles ». Poule A, 5e journée, samedi 31 octobre 2026 ; buts de Koné Ali Djinan et Ballo Assoumane pour le FC OSA (minutes non communiquées), buteur du Leader SC non communiqué. Score confirmé par Mondialsport (« Ligue 2 : OSA renverse Leader SCM, Deux Plateaux FC prend le meilleur sur AGIR, ESPI bat LYS », 31 octobre 2026) : Traoré Haziz (24e) pour Leader SC, Koné Ali Djinan (43e) et Ballo Assoumane (90e) pour OSA.',
  },
  {
    slug: 'l2-j5-2-plateaux-fc-agir-fc',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-10-31',
    venue: 'Complexe sportif de Bingerville',
    homeClub: '2 Plateaux FC',
    awayClub: 'Agir FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 18, type: 'goal', team: 'away' }, { minute: 28, type: 'goal', team: 'home' }, { minute: 54, type: 'goal', team: 'home' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (5e journée) : OSA et 2 Plateaux FC irrésistibles ». Poule B, 5e journée, samedi 31 octobre 2026 ; 2 Plateaux FC, mené au score, l’emporte grâce à un doublé (28e et 54e) dont l’auteur n’est pas nommé dans les extraits disponibles. Score confirmé par Mondialsport (« Ligue 2 : OSA renverse Leader SCM, Deux Plateaux FC prend le meilleur sur AGIR, ESPI bat LYS », 31 octobre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-sirocco-fc-as-tanda',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-10-31',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Sirocco FC',
    awayClub: 'AS Tanda',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Bolou Bamba Junior' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (5e journée) : OSA et 2 Plateaux FC irrésistibles ». Poule A, 5e journée, samedi 31 octobre 2026 (programme ami-sportif.com) ; but de Bolou Bamba Junior (Supersport CI, 7 novembre 2026). Score confirmé par Mondialsport (« Ligue 2 : OSA renverse Leader SCM, Deux Plateaux FC prend le meilleur sur AGIR, ESPI bat LYS », 31 octobre 2026).',
  },
  {
    slug: 'l2-j5-espi-lys-fc',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-10-31',
    venue: 'Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'LYS FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 52, type: 'goal', team: 'home', player: 'Emmanuel Coulibaly' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (5e journée) : OSA et 2 Plateaux FC irrésistibles ». Poule B, 5e journée, samedi 31 octobre 2026 (programme ami-sportif.com) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA renverse Leader SCM, Deux Plateaux FC prend le meilleur sur AGIR, ESPI bat LYS », 31 octobre 2026) : Emmanuel Coulibaly (52e).',
  },
  {
    slug: 'l2-j5-nour-fc-wac',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-10-31',
    homeClub: 'Nour FC',
    awayClub: 'WAC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 45, type: 'goal', team: 'home' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (5e journée) : OSA et 2 Plateaux FC irrésistibles ». Poule B, 5e journée (du 31 octobre au 2 novembre 2026, date exacte non communiquée) ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : OSA renverse Leader SCM, Deux Plateaux FC prend le meilleur sur AGIR, ESPI bat LYS », 31 octobre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-as-athletic-africa-sports',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Athletic',
    awayClub: 'Africa Sports',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home', player: 'Yves' }, { minute: 87, type: 'goal', team: 'away', player: 'Zébéyou Emmanuel' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (6e journée) : Africa, attention à Sirocco », 7 novembre 2026 : « match nul étriqué du week-end dernier contre l’AS Athletic (1-1, 5e journée) ». Poule A, dimanche 1er novembre 2026 ; buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : l’Africa arrache le nul face à l’AS Athletic, le CO Bouaflé domine JAC d’Angré, Don Koff écrase Gagnoa », 2 novembre 2026) : ouverture du score de l’AS Athletic signée « Yves », égalisation de Zébéyou Emmanuel (87e).',
  },
  {
    slug: 'l2-j6-agir-fc-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-07',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'Agir FC',
    awayClub: 'Racing Club Abidjan',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 43, type: 'goal', team: 'home', player: 'Raphael Goumou' }],
    source: 'Score publié par Supersport CI (« Ligue 2 (6e journée) : Racing Club d’Abidjan, ça devient inquiétant », 7 novembre 2026 : le Racing « battu par Agir de Guiberoua (0-1) ») ; score confirmé par la fiche « face-à-face » d’Agir FC publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule B, samedi 7 novembre 2026 à 15h30 ; recevant, stade et heure selon le programme officiel de la LFP (Agir FC – Racing Club au stade Biaka Boda de Gagnoa) ; buteur non communiqué. Buteur selon Mondialsport (« Ligue 2 (6è J) : l’AS Denguélé et Don Koff coupent la poire en deux, AGIR FC bat le Racing et sort de la zone rouge », 7 novembre 2026) : Raphael Goumou (43e).',
  },
  {
    slug: 'l1-j6-fc-mouna-us-tchologo',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-20',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    referee: { name: 'Soro Tuonifere', assistants: ['Kouakou Koffi Edmond', 'Gnangoran Kouao André'], fourthOfficial: 'Koné Guy Serge Abel', commissioner: 'Diakité Brahima' },
    homeClub: 'FC Mouna',
    awayClub: 'US Tchologo',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026) ; buteurs non communiqués. Stade et arbitres selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j6-stade-d-abidjan-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    referee: { name: 'Kpan Clément Franklin', assistants: ['Koné Lancine', 'Ouattara Mifanakatcha'], fourthOfficial: 'Dao Mohamed Djakaridja', commissioner: 'Kansonon Sara Céline' },
    homeClub: 'Stade d’Abidjan',
    awayClub: 'Bouaké FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs). Score confirmé par Supersport CI (« Ligue 1 (7e journée) : Le Stade veut mettre les Militaires au pas » : Stade « accroché par Bouaké FC (1-1) »). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026). Stade et arbitres selon le programme officiel de la LFP. Score également publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026).',
  },
  {
    slug: 'l1-j6-co-korhogo-asec-mimosas',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    referee: { name: 'Vlei Patrick Tanguy', assistants: ['N’Goh Adou Hermann', 'Bamba Kalilou'], fourthOfficial: 'Traoré Ibrahim Kalilou', commissioner: 'Traoré Maxime' },
    homeClub: 'CO Korhogo',
    awayClub: 'ASEC Mimosas',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 9, type: 'goal', team: 'home', player: 'Diby Bérenger' }, { type: 'goal', team: 'home' }, { minute: 61, type: 'goal', team: 'away', player: 'Alassane Zeba' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs). Score confirmé par Supersport CI (« Ligue 1 (6e journée) : L’ASEC Mimosas repart de Korhogo battue ») : Diby Bérenger ouvre le score pour le COK à la 9e minute, Alassane Zeba réduit l’écart pour l’ASEC à la 61e ; auteur du 2e but de Korhogo non communiqué dans l’extrait publié. 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026). Stade et arbitres selon le programme officiel de la LFP. Score également publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Attention : Mondialsport (« Ligue 1 LONACI (6è J) : L’ASEC s’incline à Korhogo ! »), 21 novembre 2026 présente Alassane Zeba (61e) comme auteur du 2e but du COK et Kouyaté Ben comme buteur de l’ASEC (64e) ; les deux sources divergent, l’attribution reste à vérifier.',
  },
  {
    slug: 'l1-j6-afad-plateau-isca-inova',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    referee: { name: 'Siaka Lidiahonde Élise', assistants: ['Ouattara Nouho', 'Oussou Yao Thierry'], fourthOfficial: 'N’Doli Sylvestre Fernand', commissioner: 'Nahi Léonard' },
    homeClub: 'AFAD Plateau',
    awayClub: 'ISCA Inova',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs). Score confirmé par Supersport CI (« Ligue 1 (6e journée) : L’AFAD prend le dessus sur ISCA »). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026). Stade et arbitres selon le programme officiel de la LFP. Score également publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026).',
  },
  {
    slug: 'l1-j6-yakro-fc-es-agboville',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-21',
    time: '18:00',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    referee: { name: 'Mudarisu Abdoul Aziz', assistants: ['Ettien Eba Médard Wenceslas', 'Koné Sékou'], fourthOfficial: 'Kokora Hugues Modeste', commissioner: 'N’Zi Honoré' },
    homeClub: 'Yakro FC',
    awayClub: 'ES Agboville',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026) ; buteurs non communiqués. Stade et arbitres selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j6-stella-club-fc-san-pedro',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-21',
    time: '18:00',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    referee: { name: 'Touré Ben Ali', assistants: ['Menan Soma Marie Jeanne', 'Koutou Kassi Pacôme'], fourthOfficial: 'Kouabenan Kouamé Jonathan', commissioner: 'Kra Koffi' },
    homeClub: 'Stella Club',
    awayClub: 'FC San Pedro',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026) ; buteurs non communiqués. Stade et arbitres selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j6-sol-fc-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    referee: { name: 'Touré Antony Pacôme', assistants: ['Nimba N’Drin Aimé', 'Bogbe Brice Hervé'], fourthOfficial: 'Gnoan Ahoua Jean', commissioner: 'Tuei Bi Tien Aimé' },
    homeClub: 'SOL FC',
    awayClub: 'Zoman FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026) ; buteurs non communiqués. Stade et arbitres selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j6-soa-ofc-adiake',
    competitionId: 'comp-l1',
    matchday: 6,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    referee: { name: 'Beke Herbert Florentin', assistants: ['Adiouman Koabenan Prosper', 'Akoua Kossonoux Denise'], fourthOfficial: 'Koffi Konan Emmanuel', commissioner: 'Echui Echui' },
    homeClub: 'SOA',
    awayClub: 'OFC Adiaké',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 80, type: 'goal', team: 'home', player: 'Coulibaly Lassiné' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs). Score confirmé par Supersport CI (avant-match de la 7e journée : « courte, mais précieuse victoire aux dépens de l’OFC Adiaké (1-0) », Coulibaly Lassiné « unique buteur face à Adiaké »). 6e journée (reportée lors de la trêve internationale, jouée du 20 au 22 novembre 2026). Stade et arbitres selon le programme officiel de la LFP. Score également publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Minute du but selon Mondialsport (« Ligue 1 LONACI : la SOA domine les débats, Adiaké et Tchologo dans le dur »), 23 novembre 2026 : Coulibaly Lassiné (80e).',
  },
  {
    slug: 'l1-j7-stade-d-abidjan-soa',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-28',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Stade d’Abidjan',
    awayClub: 'SOA',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 45, type: 'goal', team: 'home', player: 'Romaric Ouattara' }, { minute: 91, type: 'goal', team: 'away', player: 'Ibrahim Camara' }, { minute: 94, type: 'goal', team: 'home', player: 'Steeve Koffi' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Affiche annoncée par Supersport CI au complexe sportif de Bingerville. 7e journée (28-29 novembre 2026). Buteurs selon Mondialsport (« Ligue 1 LONACI (7è J) : le Stade d’Abidjan vient à bout de la SOA, l’ASEC domine Adiaké »), 28 novembre 2026 : Romaric Dognimin Ouattara (45+2) et Steeve Koffi (90+4) pour le Stade, Ibrahim Camara (90+1) pour la SOA.',
  },
  {
    slug: 'l1-j7-asec-mimosas-ofc-adiake',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-28',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'ASEC Mimosas',
    awayClub: 'OFC Adiaké',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Kevin Bakaré' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026). Stade selon le programme officiel de la LFP. Buteur selon Mondialsport (« Ligue 1 LONACI (7è J) : le Stade d’Abidjan vient à bout de la SOA, l’ASEC domine Adiaké »), 28 novembre 2026 : Kevin Bakaré.',
  },
  {
    slug: 'l1-j7-yakro-fc-isca-inova',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-28',
    time: '18:00',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'Yakro FC',
    awayClub: 'ISCA Inova',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Stade selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j7-es-agboville-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Agboville',
    awayClub: 'Zoman FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Stade selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j7-bouake-fc-fc-mouna',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Bouaké FC',
    awayClub: 'FC Mouna',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Le programme officiel de la LFP annonçait le stade de la Paix ; match joué au stade annexe de Bouaké selon LE COIN DU FOOT.',
  },
  {
    slug: 'l1-j7-fc-san-pedro-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San Pedro',
    homeClub: 'FC San Pedro',
    awayClub: 'AFAD Plateau',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Stade selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j7-stella-club-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'Stella Club',
    awayClub: 'CO Korhogo',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Stade selon le programme officiel de la LFP.',
  },
  {
    slug: 'l1-j7-us-tchologo-sol-fc',
    competitionId: 'comp-l1',
    matchday: 7,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    homeClub: 'US Tchologo',
    awayClub: 'SOL FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne et fiches des clubs) ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). 7e journée (28-29 novembre 2026) ; buteurs non communiqués. Stade selon le programme officiel de la LFP.',
  },
  {
    slug: 'l2-j8-as-tanda-fc-osa',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'AS Tanda',
    awayClub: 'FC OSA',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Supersport CI (« Ligue 2 (8e journée) : La première victoire de Tanda, OSA n’avance plus » : l’AS Tanda « en disposant du FC OSA par 2-1, le samedi 21 novembre 2026, au CTN de Bingerville ») ; score confirmé par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026), qui situe le match au Parc des Sports de Treichville comme le programme officiel. Poule A ; AS Tanda recevant et coup d’envoi à 15h30 selon le programme officiel de la LFP, qui annonçait le match au Parc des Sports de Treichville (Supersport CI le situe au CTN de Bingerville) ; buteurs non communiqués.',
  },
  {
    slug: 'l2-j8-leader-foot-jac-angre',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader Foot',
    awayClub: 'JAC Angré',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 6, type: 'goal', team: 'home' }, { minute: 39, type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-don-koff-fc-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'Sirocco FC',
    homeScore: 2,
    awayScore: 2,
    events: [{ minute: 47, type: 'goal', team: 'away' }, { minute: 66, type: 'goal', team: 'home' }, { minute: 73, type: 'goal', team: 'away' }, { minute: 87, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-denguele-fc-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-21',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Denguélé FC',
    awayClub: 'Leader SC Marcory',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 23, type: 'goal', team: 'home', player: 'Emeric N’guessan Kouakou' }, { minute: 36, type: 'goal', team: 'away' }, { minute: 41, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule A. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-sc-gagnoa-as-divo',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'SC Gagnoa',
    awayClub: 'AS Divo',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 80, type: 'goal', team: 'home', player: 'Koné Baky (sur penalty)' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule A. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Buteurs selon Ivoire.ci (« Gagnoa et Siguilolo prennent les commandes… », 23 novembre 2026) ; Apex Livescore donne la 75e (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-as-athletic-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Athletic',
    awayClub: 'Lanfiara FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A. Compositions, entraîneurs et officiels : feuille de match officielle de la LFP. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026).',
  },
  {
    slug: 'l2-j8-africa-sports-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Africa Sports',
    awayClub: 'CO Bouaflé',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A ; nul 0-0 repris aussi sur la fiche « face-à-face » d’Africa Sports. Compositions, entraîneurs et officiels : feuille de match officielle de la LFP. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-nour-fc-rfc-aboisso',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-21',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Nour FC',
    awayClub: 'RFC Aboisso',
    homeScore: 5,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026).',
  },
  {
    slug: 'l2-j8-issia-wazy-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade du Centre de l’INPHB, Yamoussoukro',
    homeClub: 'Issia Wazy',
    awayClub: 'Racing Club Abidjan',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 34, type: 'goal', team: 'away', player: 'Ouattara Lacina' }, { minute: 84, type: 'goal', team: 'away', player: 'Séverin' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule B. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Buteurs selon Ivoire.ci (« Gagnoa et Siguilolo prennent les commandes… », 23 novembre 2026) ; Apex Livescore donne la 79e pour le second but (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-wac-lys-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'WAC',
    awayClub: 'LYS FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 54, type: 'goal', team: 'home' }, { minute: 82, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-sewe-sport-agir-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'Agir FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B ; nul repris aussi sur la fiche « face-à-face » d’Agir FC. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026).',
  },
  {
    slug: 'l2-j8-siguilolo-fc-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: '2 Plateaux FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 40, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B ; victoire reprise aussi sur la fiche « face-à-face » de Siguilolo FC. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j8-espi-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-22',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'JAC Zuénoula',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026).',
  },
  {
    slug: 'l2-j8-es-bingerville-atlantis-fc',
    competitionId: 'comp-l2',
    matchday: 8,
    date: '2026-11-23',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: 'Atlantis FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 69, type: 'goal', team: 'away', player: 'Bamba Loua' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score déduit des deux classements publiés par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) avant et après la journée (points, buts marqués et encaissés des deux équipes). Poule B, lundi 23 novembre. Score confirmé par Mondialsport (« Ligue 2 (8è J) : le Sporting et Suiguilolo sont leaders dans les poules », 25 novembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-co-bouafle-leader-foot',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-28',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'CO Bouaflé',
    awayClub: 'Leader Foot',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026).',
  },
  {
    slug: 'l2-j9-jac-angre-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-28',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'JAC Angré',
    awayClub: 'Don Koff FC',
    homeScore: 5,
    awayScore: 3,
    events: [{ minute: 5, type: 'goal', team: 'home', player: 'Ariel Yohan Farel Gotta' }, { minute: 21, type: 'goal', team: 'home' }, { minute: 77, type: 'goal', team: 'home' }, { minute: 81, type: 'goal', team: 'away' }, { minute: 87, type: 'goal', team: 'home' }, { minute: 87, type: 'goal', team: 'home' }, { minute: 90, type: 'goal', team: 'away' }, { minute: 92, type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule A. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; le but de la 21e est un penalty ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-lanfiara-fc-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-28',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Lanfiara FC',
    awayClub: 'Sirocco FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A (affiche absente du programme d’ami-sportif.com). Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026).',
  },
  {
    slug: 'l2-j9-leader-sc-marcory-as-athletic',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-28',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader SC Marcory',
    awayClub: 'AS Athletic',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 4, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-as-divo-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade municipal de Divo',
    homeClub: 'AS Divo',
    awayClub: 'Denguélé FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score déduit des deux classements publiés par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) avant et après la journée (points, buts marqués et encaissés des deux équipes) ; buteurs non communiqués. Poule A. Score confirmé par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports se relance, le football endeuillé par le drame d’Atlantis FC », 2 décembre 2026).',
  },
  {
    slug: 'l2-j9-as-tanda-africa-sports',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Tanda',
    awayClub: 'Africa Sports',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 56, type: 'goal', team: 'away', player: 'Teddy Maé' }, { minute: 59, type: 'goal', team: 'away', player: 'Zébéyou Emmanuel' }],
    source: 'Score déduit des deux classements publiés par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) avant et après la journée (points, buts marqués et encaissés des deux équipes). Poule A. Compositions, entraîneurs et officiels : feuille de match officielle de la LFP. Score confirmé par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports se relance, le football endeuillé par le drame d’Atlantis FC », 2 décembre 2026). Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-issia-wazy-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-28',
    time: '15:30',
    venue: 'Stade du Centre de l’INPHB, Yamoussoukro',
    homeClub: 'Issia Wazy',
    awayClub: 'Séwé Sport',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 43, type: 'goal', team: 'away' }, { minute: 73, type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-agir-fc-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'Agir FC',
    awayClub: 'Siguilolo FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 46, type: 'goal', team: 'home' }, { minute: 55, type: 'goal', team: 'away' }, { minute: 67, type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B. Score confirmé par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports se relance, le football endeuillé par le drame d’Atlantis FC », 2 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-espi-rfc-aboisso',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'RFC Aboisso',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 54, type: 'goal', team: 'home', player: 'Emmanuel Coulibaly' }, { minute: 56, type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026). Poule B. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-racing-club-abidjan-wac',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'WAC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score déduit des deux classements publiés par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) avant et après la journée (points, buts marqués et encaissés des deux équipes) ; buteurs non communiqués. Poule B. Compositions, entraîneurs et officiels : feuille de match officielle de la LFP. Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026).',
  },
  {
    slug: 'l2-j9-2-plateaux-fc-nour-fc',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-29',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: '2 Plateaux FC',
    awayClub: 'Nour FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score déduit des deux classements publiés par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) avant et après la journée (points, buts marqués et encaissés des deux équipes) ; buteurs non communiqués. Poule B ; 2 Plateaux FC recevant selon LE COIN DU FOOT (ami-sportif.com présentait Nour FC comme recevant). Score confirmé par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026).',
  },
  {
    slug: 'l2-j4-as-tanda-as-athletic',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-26',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Tanda',
    awayClub: 'AS Athletic',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score lu sur la fiche « face-à-face » de l’AS Tanda publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026).',
  },
  {
    slug: 'l2-j5-don-koff-fc-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-02',
    venue: 'Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'SC Gagnoa',
    homeScore: 5,
    awayScore: 2,
    events: [{ minute: 10, type: 'goal', team: 'away', player: 'Traoré Ibrahim' }, { minute: 30, type: 'goal', team: 'home', player: 'Chancel Coulibaly' }, { minute: 35, type: 'goal', team: 'home', player: 'Boris Kouao' }, { minute: 69, type: 'goal', team: 'home', player: 'Kassoum Diomandé' }, { minute: 75, type: 'goal', team: 'home', player: 'Bamba Abou' }, { minute: 85, type: 'goal', team: 'home', player: 'Kassoum Diomandé' }, { minute: 90, type: 'goal', team: 'away' }],
    source: 'Score lu sur la fiche « face-à-face » de SC Gagnoa publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats). Poule A. Score confirmé par Mondialsport (« Ligue 2 : l’Africa arrache le nul face à l’AS Athletic, le CO Bouaflé domine JAC d’Angré, Don Koff écrase Gagnoa », 2 novembre 2026). Buteurs selon Ivoire.ci (« Ligue 2 Lonaci : l’Africa perd encore des points précieux… », 3 novembre 2026) pour Don Koff, Apex Livescore (fiche du match) pour Gagnoa ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-as-tanda-jac-angre',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-06',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'AS Tanda',
    awayClub: 'JAC Angré',
    homeScore: 2,
    awayScore: 2,
    events: [{ minute: 3, type: 'goal', team: 'away' }, { minute: 38, type: 'goal', team: 'away' }, { minute: 42, type: 'goal', team: 'home' }, { minute: 67, type: 'goal', team: 'home' }],
    source: 'Score lu sur la fiche « face-à-face » de l’AS Tanda publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 (6è J) : l’AS Tanda et JAC d’Angré se neutralisent, Nour FC s’impose face à l’ES Bingerville », 7 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-co-bouafle-fc-osa',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'CO Bouaflé',
    awayClub: 'FC OSA',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score lu sur la fiche « face-à-face » de FC OSA publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats) ; buteurs non communiqués. Poule A. Le match nul est corroboré par le titre de Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026). Score confirmé par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026).',
  },
  {
    slug: 'l2-j6-africa-sports-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Africa Sports',
    awayClub: 'Sirocco FC',
    homeScore: 1,
    awayScore: 3,
    events: [{ minute: 18, type: 'goal', team: 'away' }, { minute: 26, type: 'goal', team: 'away' }, { minute: 40, type: 'goal', team: 'home' }, { minute: 84, type: 'goal', team: 'away' }],
    source: 'Score lu sur la fiche « face-à-face » de l’Africa Sports publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats) ; buteurs non communiqués. Poule A. Score confirmé par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-sc-gagnoa-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'SC Gagnoa',
    awayClub: 'Lanfiara FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 43, type: 'goal', team: 'home', player: 'Koné Baky' }, { minute: 73, type: 'goal', team: 'home' }],
    source: 'Score lu sur la fiche « face-à-face » de SC Gagnoa publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats). Poule A. Score confirmé par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026). Buteurs selon Apex Livescore (fiche du match), qui écrit « Koné Seydou Baky » ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-jac-zuenoula-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-18',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'JAC Zuénoula',
    awayClub: 'Siguilolo FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 20, type: 'goal', team: 'home' }, { minute: 45, type: 'goal', team: 'away' }, { minute: 49, type: 'goal', team: 'away' }],
    source: 'Score lu sur la fiche « face-à-face » de Siguilolo FC publiée par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) (derniers résultats) ; buteurs non communiqués. Poule B, match en retard du mercredi 18 novembre (JAC Zuénoula recevant selon LE COIN DU FOOT ; le programme officiel inscrivait Siguilolo FC – JAC Zuénoula). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-espoir-de-koumassi-alliance-de-l-indenie',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-23',
    time: '18:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Espoir de Koumassi',
    awayClub: 'Alliance de l’Indénié',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule A, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-asc-bouake-real-d-abobo',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Bouaké',
    homeClub: 'ASC Bouaké',
    awayClub: 'Réal d’Abobo',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-esperance-fc-bouake-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Bouaké',
    homeClub: 'Espérance FC Bouaké',
    awayClub: 'OC Taabo',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-g27-fc-max-united-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Brofodoumé',
    homeClub: 'G27 FC',
    awayClub: 'Max United FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-academie-diakite-fc-fc-bintanan',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Adzopé',
    homeClub: 'Académie Diakité FC',
    awayClub: 'FC Bintanan',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-academie-tuo-football-young-stallion-etk',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Korhogo',
    homeClub: 'Académie Tuo Football',
    awayClub: 'Young Stallion ETK',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-zt-fc-gemelos-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Divo',
    homeClub: 'ZT FC',
    awayClub: 'Gemelos FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-rc-daloa-marahoue-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Daloa',
    homeClub: 'RC Daloa',
    awayClub: 'Marahoué FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-gbalet-sport-de-buyo-asc-ouragahio',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Buyo',
    homeClub: 'Gbalet Sport de Buyo',
    awayClub: 'ASC Ouragahio',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-as-lianes-de-danane-academy-kimbe',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Man',
    homeClub: 'AS Lianes de Danané',
    awayClub: 'Academy Kimbe',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j5-abondance-sport-fc-es-bafing',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Yamoussoukro',
    homeClub: 'Abondance Sport FC',
    awayClub: 'ES Bafing',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 5e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-fc-bintanan-esperance-fc-bouake',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-28',
    time: '15:00',
    venue: 'Stade régional de Korhogo',
    homeClub: 'FC Bintanan',
    awayClub: 'Espérance FC Bouaké',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-oc-taabo-academie-tuo-football',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-28',
    time: '15:00',
    venue: 'Stade de Daoukro',
    homeClub: 'OC Taabo',
    awayClub: 'Académie Tuo Football',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule C, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-academy-kimbe-gbalet-sport-de-buyo',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-28',
    time: '15:00',
    venue: 'Stade municipal de Divo',
    homeClub: 'Academy Kimbe',
    awayClub: 'Gbalet Sport de Buyo',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-gemelos-fc-es-bafing',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Yamoussoukro',
    homeClub: 'Gemelos FC',
    awayClub: 'ES Bafing',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-marahoue-fc-as-lianes-de-danane',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Bouaflé',
    homeClub: 'Marahoué FC',
    awayClub: 'AS Lianes de Danané',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule D, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'd3-j6-yopougon-fc-casy-foot',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Yopougon',
    homeClub: 'Yopougon FC',
    awayClub: 'Casy Foot',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par LE COIN DU FOOT (page Facebook d’informations sportives, Abidjan ; visuels transmis par l’utilisateur le 30 novembre 2026) ; buteurs non communiqués. Poule B, 6e journée. Score confirmé par Pulse Livescore et LVScore (consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-fc-osa-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-27',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'FC OSA',
    awayClub: 'SC Gagnoa',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports se relance, le football endeuillé par le drame d’Atlantis FC », 2 décembre 2026) : le SC Gagnoa « tenu en échec par OSA (0-0) » ; nul cohérent avec les classements publiés par LE COIN DU FOOT. Poule A, vendredi 27 novembre 2026.',
  },
  {
    slug: 'l1-j8-es-agboville-us-tchologo',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-04',
    time: '15:30',
    homeClub: 'ES Agboville',
    awayClub: 'US Tchologo',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 34, type: 'goal', team: 'away', player: 'Zouhoule Elvis' }, { type: 'goal', team: 'home', player: 'Doudou Traoré' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) ; score confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). 8e journée, vendredi 4 décembre 2026 au complexe sportif de Bingerville (feuille de match officielle). Buteurs selon Mondialsport (« Ligue 1 LONACI : Agboville arrache le point du nul face à Tchologo en ouverture de la 8è journée »), 4 décembre 2026 : Zouhoule Elvis (34e) pour Tchologo, Doudou Traoré en toute fin de match pour Agboville.',
  },
  {
    slug: 'l1-j8-ofc-adiake-stella-club',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-05',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'OFC Adiaké',
    awayClub: 'Stella Club',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 57, type: 'goal', team: 'home', player: 'Arouna Bolagbenti' }, { minute: 73, type: 'goal', team: 'away', player: 'Drissa Diarrassouba (sur penalty)' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 : Le Stella freiné dans son élan ») : l’OFC Adiaké ouvre le score, le Stella égalise sur penalty en seconde période ; buteurs non communiqués ; score également confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). Stade selon ami-sportif.com. Buteurs selon ami-sportif.com (« Ligue 1 ivoirienne : Bouaké FC sur le podium, le Stade d’Abidjan conserve son fauteuil de leader », 7 décembre 2026) : Arouna Bolagbenti ouvre le score à la 57e, Drissa Diarrassouba égalise sur penalty à la 73e.',
  },
  {
    slug: 'l1-j8-zoman-fc-yakro-fc',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-05',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Zoman FC',
    awayClub: 'Yakro FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) ; score confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). Stade selon ami-sportif.com.',
  },
  {
    slug: 'l1-j8-asec-mimosas-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'ASEC Mimosas',
    awayClub: 'Stade d’Abidjan',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) ; score confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). 8e journée, dimanche 6 décembre 2026 ; buteurs non communiqués. Stade selon ami-sportif.com. ASEC Mimosas recevant selon Footlive et la feuille de match officielle (ami-sportif.com présentait l’affiche Stade d’Abidjan – ASEC Mimosas). Penalty de Romaric Ouattara (Stade d’Abidjan) arrêté par Charles Folly (ASEC Mimosas) selon ami-sportif.com (« Ligue 1 ivoirienne : Bouaké FC sur le podium, le Stade d’Abidjan conserve son fauteuil de leader », 7 décembre 2026).',
  },
  {
    slug: 'l1-j8-co-korhogo-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    homeClub: 'CO Korhogo',
    awayClub: 'AFAD Plateau',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 23, type: 'goal', team: 'home', player: 'Michel Ani' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) ; score confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). 8e journée, dimanche 6 décembre 2026 ; buteurs non communiqués. Stade selon ami-sportif.com. But de Michel Ani sur penalty à la 23e selon ami-sportif.com (« Ligue 1 ivoirienne : Bouaké FC sur le podium, le Stade d’Abidjan conserve son fauteuil de leader », 7 décembre 2026).',
  },
  {
    slug: 'l1-j8-sol-fc-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-06',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'SOL FC',
    awayClub: 'Bouaké FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { minute: 65, type: 'goal', team: 'away', player: 'Ibrahim Dicko' }, { minute: 90, type: 'goal', team: 'away', player: 'Meoolah Ange Ziké' }],
    source: 'Victoire 2-1 de Bouaké FC publiée par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026) et par Sport-Ivoire (« Football-Ligue Lonaci (8e jrnée) : … SOL FC 1-2 Bouaké FC ») ; Footlive donnait 0-0, score corrigé. 8e journée, dimanche 6 décembre 2026 ; buteurs non communiqués. Stade selon ami-sportif.com. Buteurs de Bouaké FC selon ami-sportif.com (« Ligue 1 ivoirienne : Bouaké FC sur le podium, le Stade d’Abidjan conserve son fauteuil de leader », 7 décembre 2026) : Ibrahim Dicko égalise à la 65e, Meoolah Ange Ziké donne la victoire à la 90e ; buteur de SOL FC non communiqué.',
  },
  {
    slug: 'l1-j8-fc-mouna-soa',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'FC Mouna',
    awayClub: 'SOA',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) ; score confirmé par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026). 8e journée, dimanche 6 décembre 2026 ; buteurs non communiqués. Stade selon ami-sportif.com.',
  },
  {
    slug: 'l1-j8-fc-san-pedro-isca-inova',
    competitionId: 'comp-l1',
    matchday: 8,
    date: '2026-12-05',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San Pedro',
    homeClub: 'FC San Pedro',
    awayClub: 'ISCA Inova',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par l’AIP (« Ligue 1 (8e J) : l’ASEC Mimosas toujours en quête de repères après un nul face au Stade d’Abidjan », 7 décembre 2026) (l’ISCA « a réalisé une bonne opération à l’extérieur en battant le FC San Pedro (2-1) ») et par Sport-Ivoire (« FC San Pedro 1-2 ISCA »). 8e journée, samedi 5 décembre 2026 au stade Laurent Pokou (ami-sportif.com présentait l’affiche ISCA – FC San Pedro) ; buteurs non communiqués.',
  },
  {
    slug: 'l2-j10-africa-sports-fc-osa',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Africa Sports',
    awayClub: 'FC OSA',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 10, type: 'goal', team: 'home', player: 'Yohou Boris' }],
    source: 'ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026) et Supersport CI (« Ligue 2 (11e journée) : Leader, l’Africa veut poursuivre sa remontée », 12 décembre 2026 : Yohou Boris, « auteur de l’unique but contre OSA »). Poule A, 10e journée, dimanche 6 décembre 2026 ; minute du but non communiquée. Minute du but selon Mondialsport (« Ligue 2 : l’Africa prend le meilleur sur OSA, JAC de Zuenoula s’impose face à LYS, l’ESPI domine Deux Plateaux », 7 décembre 2026) : Yohou Boris (10e).',
  },
  {
    slug: 'l2-j10-jac-angre-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-05',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Lanfiara FC',
    awayClub: 'JAC Angré',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026). Poule A, 10e journée. Date, stade et équipe recevante selon Mondialsport. Buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026).',
  },
  {
    slug: 'l2-j10-leader-sc-marcory-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Sirocco FC',
    awayClub: 'Leader SC Marcory',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026). Poule A, 10e journée. Date, stade et équipe recevante selon Mondialsport. Buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026).',
  },
  {
    slug: 'l2-j10-don-koff-fc-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'CO Bouaflé',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026). Poule A, 10e journée. Date, stade et équipe recevante selon Mondialsport. Buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026).',
  },
  {
    slug: 'l2-j10-as-athletic-as-divo',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'AS Athletic',
    awayClub: 'AS Divo',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 70, type: 'goal', team: 'home', player: 'Souleymane Silue' }],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026). Poule A, 10e journée. Date, stade et équipe recevante selon Mondialsport. Score confirmé par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026). Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-leader-foot-as-tanda',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    homeClub: 'Leader Foot',
    awayClub: 'AS Tanda',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par ami-sportif.com (« Ligue 2 ivoirienne : l’Africa Sports enchaîne et s’installe dans le haut du classement », 7 décembre 2026). Poule A, 10e journée. Date (journée du dimanche 6 décembre 2026), stade et équipe recevante non précisés ; ordre des équipes repris de l’article. Buteurs non communiqués. Score confirmé par Mondialsport (« Ligue 2 : Leader Foot et l’AS Tanda coupent la poire en deux », 5 décembre 2026).',
  },
  {
    slug: 'l1-j9-fc-mouna-asec-mimosas',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'FC Mouna',
    awayClub: 'ASEC Mimosas',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 80, type: 'goal', team: 'away', player: 'Atté Youssifou' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 : L’ASEC fait sauter le verrou de Mouna en fin de match », 12 décembre 2026) : but d’Atté Youssifou à la 80e minute. Stade selon Supersport CI.',
  },
  {
    slug: 'l1-j9-afad-plateau-ofc-adiake',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'AFAD Plateau',
    awayClub: 'OFC Adiaké',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 37, type: 'goal', team: 'away', player: 'Amondji Tanon André' }, { minute: 45, type: 'goal', team: 'home', player: 'Traoré Sidiki' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 : L’AFAD arrache le nul face à l’OFC Adiaké », 12 décembre 2026) : Amondji Tanon André ouvre le score pour l’OFC Adiaké à la 37e, Traoré Sidiki égalise pour l’AFAD à la 45e+4.',
  },
  {
    slug: 'l1-j9-fc-san-pedro-yakro-fc',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-13',
    time: '15:30',
    venue: 'San Pedro',
    homeClub: 'FC San Pedro',
    awayClub: 'Yakro FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 13 décembre 2026. 9e journée, stade selon Supersport CI. Score 1-1 confirmé par Mondialsport (« Ligue 1 LONACI (9è J) : le Stella se défait du Stade et prend les commandes, ISCA domine Korhogo »), 14 décembre 2026.',
  },
  {
    slug: 'l1-j9-soa-sol-fc',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Yamoussoukro',
    homeClub: 'SOA',
    awayClub: 'SOL FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 13 décembre 2026. 9e journée, stade selon Supersport CI ; le match nul est confirmé par le classement de Supersport CI (« Ligue 1 (Le point après la 9e journée) : Le trône bouge, le Stella s’installe », 16 décembre 2026) (SOA 14 points, SOL FC 10 points). Score 0-0 confirmé par Mondialsport (« Ligue 1 LONACI (9è J) : le Stella se défait du Stade et prend les commandes, ISCA domine Korhogo »), 14 décembre 2026.',
  },
  {
    slug: 'l1-j9-stella-club-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'Stella Club',
    awayClub: 'Stade d’Abidjan',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 67, type: 'goal', team: 'home', player: 'Goh Richmond' }, { minute: 88, type: 'goal', team: 'home', player: 'Tra Béranger' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 (Le point après la 9e journée) : Le trône bouge, le Stella s’installe », 16 décembre 2026) : le Stella prend la tête avec 16 points. Stade selon Supersport CI. Buteurs selon Mondialsport (« Ligue 1 LONACI (9è J) : le Stella se défait du Stade et prend les commandes, ISCA domine Korhogo »), 14 décembre 2026 : Goh Richmond (67e) et Tra Béranger (88e).',
  },
  {
    slug: 'l2-j11-africa-sports-leader-foot',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Africa Sports',
    awayClub: 'Leader Foot',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 21, type: 'goal', team: 'home', player: 'Traoré Mamadou' }, { minute: 41, type: 'goal', team: 'away' }, { minute: 86, type: 'goal', team: 'home', player: 'Zébéyou Emmanuel' }],
    source: 'Score publié par ami-sportif.com (« Africa Sports s’impose face à Leader Foot Académie (2-1) et relance la course à la montée en Ligue 1 », 13 décembre 2026). Poule A, 11e journée ; l’Africa Sports passe 2e avec 19 points. Score confirmé par Mondialsport (« Ligue 2 : l’Africa bat Leader Foot, Gagnoa s’incline face à l’AS Athletic, Siguilolo domine le Séwé, Issia et Nour se neutralisent », 14 décembre 2026) : Traoré Mamadou et Zébéyou Emmanuel. Buteurs selon Mondialsport ; minutes selon Ivoire.ci (« L’Africa Sports grimpe à la 2e place avec 19 points », 16 décembre 2026), et Apex Livescore pour le but de Leader Foot ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-sc-gagnoa-as-athletic',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'SC Gagnoa',
    awayClub: 'AS Athletic',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par ami-sportif.com (« Africa Sports s’impose face à Leader Foot Académie (2-1) et relance la course à la montée en Ligue 1 », 13 décembre 2026). Poule A, 11e journée ; le SC Gagnoa reste leader avec 20 points. Buteur non communiqué. Score confirmé par Mondialsport (« Ligue 2 : l’Africa bat Leader Foot, Gagnoa s’incline face à l’AS Athletic, Siguilolo domine le Séwé, Issia et Nour se neutralisent », 14 décembre 2026).',
  },
  {
    slug: 'l1-j9-isca-inova-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 9,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Bingerville',
    homeClub: 'ISCA Inova',
    awayClub: 'CO Korhogo',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 22, type: 'goal', team: 'home', player: 'Yaméogo Guy' }, { minute: 45, type: 'goal', team: 'home', player: 'Somé Adama' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive, page de l’ISCA, 16 décembre 2026. La victoire de l’ISCA est corroborée par le classement de Supersport CI (« Ligue 1 (Le point après la 9e journée) : Le trône bouge, le Stella s’installe », 16 décembre 2026 : ISCA 14 points, CO Korhogo 8). Stade selon Supersport CI. Score confirmé par Mondialsport (« Ligue 1 LONACI (9è J) : le Stella se défait du Stade et prend les commandes, ISCA domine Korhogo »), 14 décembre 2026 : Yaméogo Guy (22e) et Somé Adama (45+1) pour ISCA ; buteur de Korhogo non communiqué.',
  },
  {
    slug: 'l1-j10-sol-fc-asec-mimosas',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-18',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'SOL FC',
    awayClub: 'ASEC Mimosas',
    homeScore: 0,
    awayScore: 3,
    events: [{ minute: 14, type: 'goal', team: 'away', player: 'Kouyaté Ben Guel' }, { minute: 58, type: 'goal', team: 'away', player: 'Amany N’Doua' }, { minute: 86, type: 'goal', team: 'away', player: 'Kouyaté Ben Guel' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 (10e journée) : L’ASEC sans pitié pour le SOL FC », 18 décembre 2026) : Kouyaté Ben Guel (14e, 86e) et Amany N’Doua (58e). Stade selon Supersport CI.',
  },
  {
    slug: 'l1-j10-es-agboville-soa',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeClub: 'ES Agboville',
    awayClub: 'SOA',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { minute: 74, type: 'goal', team: 'away', player: 'Idriss Traoré', assist: 'Marc Gbao' }, { type: 'goal', team: 'away', player: 'Mamadou Sidibé', assist: 'Marc Gbao' }, { minute: 95, type: 'goal', team: 'away', player: 'Diakité Siaka' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 (10e journée) : La SOA reprend les commandes, Mouna surprend le Stella », 19 décembre 2026). La SOA reprend la tête avec 17 points. Stade selon Supersport CI. Buteurs selon ami-sportif.com (« Ligue 1 ivoirienne : la SOA reprend le fauteuil de leader, Yamoussoukro FC reste dans le sillage », 21 décembre 2026) : l’ES Agboville mène à la pause (buteur non communiqué), Idriss Traoré égalise (74e, passe de Marc Gbao), Mamadou Sidibé donne l’avantage de la tête sur corner de Marc Gbao (minute non communiquée), Diakité Siaka scelle le score (90e+5).',
  },
  {
    slug: 'l1-j10-stella-club-fc-mouna',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Stella Club',
    awayClub: 'FC Mouna',
    homeScore: 2,
    awayScore: 4,
    events: [{ minute: 45, type: 'goal', team: 'away', player: 'Kamara Aziz' }, { minute: 45, type: 'goal', team: 'home', player: 'Diarrassouba Drissa (sur penalty)' }, { minute: 69, type: 'goal', team: 'away', player: 'Stane Dou' }, { minute: 87, type: 'goal', team: 'away', player: 'Joseph Eloye' }, { minute: 95, type: 'goal', team: 'away', player: 'Souleymane Ouattara' }, { type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 (10e journée) : La SOA reprend les commandes, Mouna surprend le Stella », 19 décembre 2026). Le FC Mouna rejoint le Stella à 16 points. Stade selon ami-sportif.com. Buteurs non communiqués. Buteurs de Mouna selon Mondialsport (« Ligue 1 LONACI (10è J) : Mouna domine le Stella, la SOA renverse Agboville »), 19 décembre 2026 : Kamara Aziz (45+3), Stane Dou (69e), Joseph Eloye (87e) et Souleymane Ouattara (90+5). Penalty de Diarrassouba Drissa (45+4) pour le Stella selon DailySports ; auteur du 2e but du Stella non communiqué.',
  },
  {
    slug: 'l1-j10-yakro-fc-us-tchologo',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-20',
    time: '16:00',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'Yakro FC',
    awayClub: 'US Tchologo',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne ; 2-1 affiché le 20 décembre au soir, corrigé en 3-1 le 21) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne : la SOA reprend le fauteuil de leader, Yamoussoukro FC reste dans le sillage », 21 décembre 2026) : Yakro FC 3-1 US Tchologo, Yakro FC à 16 points. 10e journée ; buteurs non communiqués.',
  },
  {
    slug: 'l1-j10-fc-san-pedro-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-20',
    time: '15:30',
    homeClub: 'FC San Pedro',
    awayClub: 'CO Korhogo',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne, 20 décembre 2026) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne : la SOA reprend le fauteuil de leader, Yamoussoukro FC reste dans le sillage », 21 décembre 2026). 10e journée ; buteurs non communiqués.',
  },
  {
    slug: 'l1-j10-stade-d-abidjan-afad-plateau',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Stade d’Abidjan',
    awayClub: 'AFAD Plateau',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 2, type: 'goal', team: 'away', player: 'Jarju Kalilu' }, { minute: 8, type: 'goal', team: 'away', player: 'Touré Mohamed Junior' }, { minute: 80, type: 'goal', team: 'home', player: 'Fadir Segodo Idriss' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne) et confirmé par Supersport CI (« Ligue 1 (10e journée) : Le Stade s’enfonce », 20 décembre 2026) : Jarju Kalilu (2e) et Touré Mohamed Junior (8e) pour l’AFAD, Fadir Segodo Idriss (80e) pour le Stade d’Abidjan.',
  },
  {
    slug: 'l2-j12-don-koff-fc-africa-sports',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'Africa Sports',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 8, type: 'goal', team: 'away', player: 'Zébéyou Emmanuel' }, { minute: 39, type: 'goal', team: 'home', player: 'Boris Kouao (sur penalty)' }],
    source: 'Score publié par Supersport CI, « Ligue 2 (12e journée) : L’Africa Sports freiné par Don Koff FC », 20 décembre 2026. Poule A ; Zébéyoux Emmanuel ouvre le score pour l’Africa à la 8e minute. Stade selon ce compte rendu (l’avant-match annonçait le stade Charles Konan Banny). Le match nul est corroboré par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026) (« Donkoff accroche l’Africa »). Supersport CI écrit « Zébéyoux » ; Mondialsport, Zébéyou Emmanuel. Score confirmé par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026). Buteurs selon page Facebook « Ligue 2 Ivoirienne by A » pour l’égalisation de Don Koff (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l1-j10-isca-inova-ofc-adiake',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Centre technique national, Bingerville',
    homeClub: 'ISCA Inova',
    awayClub: 'OFC Adiaké',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne, 21 décembre 2026) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne : la SOA reprend le fauteuil de leader, Yamoussoukro FC reste dans le sillage », 21 décembre 2026). 10e journée ; stade selon ami-sportif.com ; buteur non communiqué.',
  },
  {
    slug: 'l1-j10-zoman-fc-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 10,
    date: '2026-12-20',
    time: '15:30',
    homeClub: 'Zoman FC',
    awayClub: 'Bouaké FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne, 20 décembre 2026) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne : la SOA reprend le fauteuil de leader, Yamoussoukro FC reste dans le sillage », 21 décembre 2026). 10e journée.',
  },
  {
    slug: 'l1-j11-ofc-adiake-fc-san-pedro',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-26',
    time: '15:30',
    homeClub: 'OFC Adiaké',
    awayClub: 'FC San Pedro',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 70, type: 'goal', team: 'away', player: 'Issouf Dosso' }, { minute: 76, type: 'goal', team: 'away', player: 'Amalaman Allou' }],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 26 décembre 2026. La victoire de FC San Pedro est corroborée par le titre de Supersport CI (« Ligue 1 (11e journée) : Le Stella cale encore, San Pedro assure », 26 décembre 2026), dont le texte n’a pas pu être lu. 11e journée ; stade précisé ci-dessous. Score confirmé par Mondialsport (« Ligue 1 LONACI : SOL FC se défait du Stella, San Pedro terrasse Adiaké »), 26 décembre 2026 : Issouf Dosso (70e) et Amalaman Allou (76e), au Centre national technique de Bingerville.',
  },
  {
    slug: 'l1-j11-sol-fc-stella-club',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-26',
    time: '15:30',
    homeClub: 'SOL FC',
    awayClub: 'Stella Club',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 58, type: 'goal', team: 'home', player: 'Assemian Ariel' }, { minute: 64, type: 'goal', team: 'home', player: 'Moussa Fofana' }],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 26 décembre 2026. La contre-performance du Stella est corroborée par le titre de Supersport CI (« Ligue 1 (11e journée) : Le Stella cale encore, San Pedro assure », 26 décembre 2026), dont le texte n’a pas pu être lu. 11e journée ; stade précisé ci-dessous. Score confirmé par Mondialsport (« Ligue 1 LONACI : SOL FC se défait du Stella, San Pedro terrasse Adiaké »), 26 décembre 2026 : Assemian Ariel (58e) et Moussa Fofana (64e), au Complexe sportif de Bingerville.',
  },
  {
    slug: 'l1-j11-asec-mimosas-es-agboville',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-27',
    time: '15:30',
    homeClub: 'ASEC Mimosas',
    awayClub: 'ES Agboville',
    homeScore: 3,
    awayScore: 1,
    events: [{ minute: 35, type: 'goal', team: 'home' }, { minute: 74, type: 'goal', team: 'home', player: 'Adama Fofana' }, { minute: 95, type: 'goal', team: 'home', player: 'Zouzoua Caleb' }, { type: 'goal', team: 'away', player: 'Formoso Da Silva (sur penalty)' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne, 27 décembre 2026) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne/ J 11 : l’US Tchologo retrouve la victoire, l’ASEC Mimosas provisoirement leader », 28 décembre 2026) : but contre son camp du gardien d’Agboville, Adama Fofana et Zouzoua Caleb pour l’ASEC, Formoso Da Silva pour Agboville (minutes non communiquées). Victoire corroborée par Supersport CI (« L’ASEC reprend provisoirement les commandes »). L’ASEC (19 points) prend provisoirement la tête. 11e journée. Détail selon Mondialsport (« Ligue 1 LONACI : l’ASEC domine Agboville, ISCA bat le Stade, Yamoussoukro s’impose devant Korhogo, Bouaké s’incline face à Tchologo »), 28 décembre 2026 : contre son camp de Saré Ibrahim (35e), Fofana Adama (74e), Zouzoua Caleb (90+5) ; penalty de Da Silva pour Agboville.',
  },
  {
    slug: 'l1-j11-yakro-fc-co-korhogo',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-27',
    time: '18:00',
    homeClub: 'Yakro FC',
    awayClub: 'CO Korhogo',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 32, type: 'goal', team: 'home', player: 'Djibril Bastou' }],
    source: 'Score donné par Footlive (page de la Ligue 1 ivoirienne, 27 décembre 2026) et confirmé par ami-sportif.com (« Ligue 1 ivoirienne/ J 11 : l’US Tchologo retrouve la victoire, l’ASEC Mimosas provisoirement leader », 28 décembre 2026) : Djibril Bastou (32e). Yakro FC à 19 points, le CO Korhogo reste dernier (8 points). 11e journée.',
  },
  {
    slug: 'l1-j11-isca-inova-stade-d-abidjan',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-27',
    time: '15:30',
    homeClub: 'ISCA Inova',
    awayClub: 'Stade d’Abidjan',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home', player: 'Quaicoé Enoch' }],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 27 décembre 2026. 11e journée ; stade précisé ci-dessous. Score confirmé par Mondialsport (« Ligue 1 LONACI : l’ASEC domine Agboville, ISCA bat le Stade, Yamoussoukro s’impose devant Korhogo, Bouaké s’incline face à Tchologo »), 28 décembre 2026 : un but contre son camp et une réalisation de Quaicoé Enoch.',
  },
  {
    slug: 'l1-j11-soa-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-28',
    time: '18:00',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'SOA',
    awayClub: 'Zoman FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 15, type: 'goal', team: 'away', player: 'Bamba Vamoussa' }, { minute: 89, type: 'goal', team: 'away', player: 'Wapo Ange' }],
    source: 'Score publié par Footlive, page de la Ligue 1 ivoirienne, 28 décembre 2026. 11e journée ; stade selon DailySports (« Ligue 1 ivoirienne : programme complet, dates, stades et horaires de la 11e journée »). Score confirmé par Mondialsport (« Ligue 1 LONACI (11è J) : Zoman fait chuter la SOA, l’AFAD et Mouna se neutralisent »), 28 décembre 2026 : Bamba Vamoussa (15e) et Wapo Ange (89e). Mondialsport situe le match au stade Robert Champroux de Marcory, DailySports au stade Charles Konan Banny : lieu à vérifier.',
  },
  {
    slug: 'l1-j11-afad-plateau-fc-mouna',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-28',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'AFAD Plateau',
    awayClub: 'FC Mouna',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 1 LONACI (11è J) : Zoman fait chuter la SOA, l’AFAD et Mouna se neutralisent », 28 décembre 2026) : match nul et vierge au Complexe sportif de Bingerville ; AFAD 3e et Mouna 5e avec 17 points. Score également affiché par Footlive (page de la Ligue 1 ivoirienne) ; le match nul est corroboré par le classement de Bénin Web TV / B-Sport. Stade selon DailySports. 11e journée.',
  },
  {
    slug: 'l1-j11-us-tchologo-bouake-fc',
    competitionId: 'comp-l1',
    matchday: 11,
    date: '2026-12-27',
    time: '15:30',
    homeClub: 'US Tchologo',
    awayClub: 'Bouaké FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Elvis Zouhoulé (sur penalty)' }],
    source: 'Score publié par ami-sportif.com (« Ligue 1 ivoirienne/ J 11 : l’US Tchologo retrouve la victoire, l’ASEC Mimosas provisoirement leader », 28 décembre 2026) : victoire 1-0 de l’US Tchologo, la première de la saison, sur penalty d’Elvis Zouhoulé après l’heure de jeu ; Tchologo à 9 points (14e), Bouaké FC 9e (14 points). Footlive affichait 0-0, score non retenu. 11e journée. Score confirmé par Mondialsport (« Ligue 1 LONACI : l’ASEC domine Agboville, ISCA bat le Stade, Yamoussoukro s’impose devant Korhogo, Bouaké s’incline face à Tchologo »), 28 décembre 2026 : Zouhoule Elvis, seul but du match, sur penalty.',
  },
  {
    slug: 'l2-j1-fc-osa-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-06',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'FC OSA',
    awayClub: 'Don Koff FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 87, type: 'goal', team: 'home', player: 'Koné Ali Djinan (sur penalty)' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA prend le meilleur sur Don Koff, Leader et Lanfiara se neutralisent », 7 octobre 2026) : penalty de Koné Ali Djinan (87e). Équipe recevante, heure et stade selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026). Poule A, 1e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j1-as-athletic-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-12-24',
    homeClub: 'AS Athletic',
    awayClub: 'Sirocco FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 31, type: 'goal', team: 'away' }, { minute: 62, type: 'goal', team: 'home' }, { minute: 91, type: 'goal', team: 'home' }],
    source: 'Match reporté de la 1re journée. Score et date relevés sur Checklive (résultat du 24 décembre 2026, vu par une recherche web ; page non consultée). Compatible avec le classement après la 13e journée publié par Mondialsport (30 décembre 2026), qui suppose une victoire de l’AS Athletic par un but d’écart. Stade et buteurs non communiqués. Poule A, 1re journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; 62e sur penalty ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j1-leader-foot-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-06',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Leader Foot',
    awayClub: 'Lanfiara FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA prend le meilleur sur Don Koff, Leader et Lanfiara se neutralisent », 7 octobre 2026). Stade selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026). Poule A, 1e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-denguele-fc-as-tanda',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-16',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Denguélé FC',
    awayClub: 'AS Tanda',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : Denguélé et Tanda coupent la poire en deux », 16 octobre 2026), en ouverture de la 3e journée. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-lys-fc-nour-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-26',
    venue: 'Centre national technique, Bingerville',
    homeClub: 'LYS FC',
    awayClub: 'Nour FC',
    homeScore: 3,
    awayScore: 1,
    events: [{ minute: 19, type: 'goal', team: 'home', player: 'Abdul' }, { minute: 40, type: 'goal', team: 'away', player: 'Odilon Gneneankle' }, { minute: 55, type: 'goal', team: 'home', player: 'Abdul' }, { minute: 62, type: 'goal', team: 'home', player: 'Abdul' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : LYS domine Nour FC », 26 octobre 2026) : triplé d’Abdul. Date selon Mondialsport (« Ligue 2 : « Gagnoa-Leader Foot », « Africa-Denguélé », programme de la 4e journée », 22 octobre 2026). Poule B, 4e journée. Minutes (19e, 55e, 62e) selon l’affiche du LYS publiée avec l’article. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) pour le but de Nour FC (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-leader-foot-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Leader Foot',
    awayClub: 'Denguélé FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Chris Kanga' }, { type: 'goal', team: 'home', player: 'Koné Mariko' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa arrache le nul face à l’AS Athletic, le CO Bouaflé domine JAC d’Angré, Don Koff écrase Gagnoa », 2 novembre 2026) : buts de Chris Kanga et Koné Mariko. Date et stade selon Mondialsport (« Ligue 2 : OSA affronte Leader, l’Africa veut rebondir face à l’AS Athletic, programme de la 5e journée », 29 octobre 2026). Poule A, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-jac-angre-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-02',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'JAC Angré',
    awayClub: 'CO Bouaflé',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 73, type: 'goal', team: 'away', player: 'Diabate Aboudramane' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa arrache le nul face à l’AS Athletic, le CO Bouaflé domine JAC d’Angré, Don Koff écrase Gagnoa », 2 novembre 2026) (4e victoire de suite du CO Bouaflé). Équipe recevante, date et stade selon Mondialsport (« Ligue 2 : OSA affronte Leader, l’Africa veut rebondir face à l’AS Athletic, programme de la 5e journée », 29 octobre 2026). Poule A, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-denguele-fc-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-07',
    venue: 'Centre national technique, Bingerville',
    homeClub: 'Denguélé FC',
    awayClub: 'Don Koff FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : l’AS Denguélé et Don Koff coupent la poire en deux, AGIR FC bat le Racing et sort de la zone rouge », 7 novembre 2026). Date selon Mondialsport (« Ligue 2 : choc entre Bouaflé et OSA, programme de la 6e journée », 6 novembre 2026). Poule A, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-es-bingerville-nour-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-06',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: 'Nour FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 62, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : l’AS Tanda et JAC d’Angré se neutralisent, Nour FC s’impose face à l’ES Bingerville », 7 novembre 2026). Équipe recevante et stade selon Mondialsport (« Ligue 2 : choc entre Bouaflé et OSA, programme de la 6e journée », 6 novembre 2026). Poule B, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-rfc-aboisso-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-13',
    venue: 'Stade municipal Aka Aouélé, Aboisso',
    homeClub: 'RFC Aboisso',
    awayClub: 'Siguilolo FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 46, type: 'goal', team: 'away', player: 'Serge Bawa' }, { minute: 54, type: 'goal', team: 'away', player: 'Botty' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (7è J) : Siguilolo prend le meilleur sur Aboisso et se hisse sur le podium de la poule B », 13 novembre 2026) : Serge Bawa (46e) et Botty (54e). Poule B, 7e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-siguilolo-fc-issia-wazy',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: 'Issia Wazy',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa prend le meilleur sur OSA, JAC de Zuenoula s’impose face à LYS, l’ESPI domine Deux Plateaux », 7 décembre 2026). Stade selon Mondialsport (« Ligue 2 : programme complet de la 10e journée », 2 décembre 2026) ; date exacte non publiée (week-end de la 10e journée). Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-fc-osa-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-11',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'FC OSA',
    awayClub: 'Denguélé FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 28, type: 'goal', team: 'home', player: 'Doumbia Mohamed' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA domine Denguélé en ouverture de la 11è journée », 11 décembre 2026) : Doumbia Mohamed (28e). Poule A, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-as-tanda-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Centre national technique, Bingerville',
    homeClub: 'AS Tanda',
    awayClub: 'Don Koff FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 35, type: 'goal', team: 'away' }, { minute: 90, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (11è J) : Don Koff bat Tanda, Divo domine Sirocco, AGIR s’incline devant ESPI », 12 décembre 2026). Poule A, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-as-divo-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Stade municipal de Divo',
    homeClub: 'AS Divo',
    awayClub: 'Sirocco FC',
    homeScore: 4,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (11è J) : Don Koff bat Tanda, Divo domine Sirocco, AGIR s’incline devant ESPI », 12 décembre 2026) (« le succès 4 à 2 de l’AS Divo »). Affiche selon Mondialsport (« Ligue 2 : programme complet de la 11e journée », 9 décembre 2026). Poule A, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-co-bouafle-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'CO Bouaflé',
    awayClub: 'Lanfiara FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 33, type: 'goal', team: 'home' }, { minute: 43, type: 'goal', team: 'away', player: 'Hamid' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (11è J) : Don Koff bat Tanda, Divo domine Sirocco, AGIR s’incline devant ESPI », 12 décembre 2026). Poule A, 11e journée. Buteurs selon l’affiche de Lanfiara publiée avec l’article : CO Bouaflé (33e, buteur non précisé), Hamid (43e). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-agir-fc-espi',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-12',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'Agir FC',
    awayClub: 'ESPI',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 92, type: 'goal', team: 'away', player: 'Wilfred Bablé' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (11è J) : Don Koff bat Tanda, Divo domine Sirocco, AGIR s’incline devant ESPI », 12 décembre 2026). Poule B, 11e journée. Buteur selon l’affiche de l’ESPI publiée avec l’article : Wilfred Bablé (90+2). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-issia-wazy-nour-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'Issia Wazy',
    awayClub: 'Nour FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 16, type: 'goal', team: 'home' }, { minute: 73, type: 'goal', team: 'away', player: 'Mohamed Kassim Kone' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa bat Leader Foot, Gagnoa s’incline face à l’AS Athletic, Siguilolo domine le Séwé, Issia et Nour se neutralisent », 14 décembre 2026). Poule B, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-sewe-sport-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'Siguilolo FC',
    homeScore: 2,
    awayScore: 3,
    events: [{ minute: 14, type: 'goal', team: 'home' }, { minute: 23, type: 'goal', team: 'home' }, { minute: 40, type: 'goal', team: 'away' }, { minute: 85, type: 'goal', team: 'away' }, { minute: 90, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa bat Leader Foot, Gagnoa s’incline face à l’AS Athletic, Siguilolo domine le Séwé, Issia et Nour se neutralisent », 14 décembre 2026) (victoire 3-2 de Siguilolo) ; équipe recevante selon Mondialsport (« Ligue 2 : programme complet de la 11e journée », 9 décembre 2026). Poule B, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-racing-club-abidjan-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-14',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'ES Bingerville',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 57, type: 'goal', team: 'home', player: 'Toto' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : LYS et Aboisso se neutralisent, l’ES Bingerville prend le meilleur sur le Racing », 14 décembre 2026) (victoire 2-1 de l’ES Bingerville) ; équipe recevante selon Mondialsport (« Ligue 2 : programme complet de la 11e journée », 9 décembre 2026). Poule B, 11e journée. Buteur du Racing selon l’affiche du club publiée avec l’article : Toto (57e). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-lys-fc-rfc-aboisso',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-14',
    time: '15:30',
    venue: 'Centre national technique, Bingerville',
    homeClub: 'LYS FC',
    awayClub: 'RFC Aboisso',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : LYS et Aboisso se neutralisent, l’ES Bingerville prend le meilleur sur le Racing », 14 décembre 2026). Poule B, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-as-athletic-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-18',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'AS Athletic',
    awayClub: 'Denguélé FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away', player: 'Franck Ulrich' }, { type: 'goal', team: 'away', player: 'Wilfried Goua Bi' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’AS Denguélé bat l’AS Athletic en ouverture de la 12è journée », 18 décembre 2026) : Franck Ulrich puis Wilfried Goua Bi. Équipe recevante et stade selon Mondialsport (« Ligue 2 : affiches de la 12e journée », 16 décembre 2026). Poule A, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-sirocco-fc-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Sirocco FC',
    awayClub: 'SC Gagnoa',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away', player: 'Koné Baky' }, { type: 'goal', team: 'away', player: 'Koné Baky' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : Gagnoa terrasse Sirocco, Nour s’incline face au Séwé, Deux Plateaux et LYS se partagent les points », 19 décembre 2026) : doublé de Koné Baky. Poule A, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-lanfiara-fc-as-tanda',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Lanfiara FC',
    awayClub: 'AS Tanda',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 88, type: 'goal', team: 'home', player: 'Marc Aka' }, { minute: 90, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : Gagnoa terrasse Sirocco, Nour s’incline face au Séwé, Deux Plateaux et LYS se partagent les points », 19 décembre 2026). Stade selon Mondialsport (« Ligue 2 : affiches de la 12e journée », 16 décembre 2026). Poule A, 12e journée. Buteurs selon l’affiche de Lanfiara publiée avec l’article : Marc Aka (88e), AS Tanda (90e, buteur non précisé). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-nour-fc-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Nour FC',
    awayClub: 'Séwé Sport',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 20, type: 'goal', team: 'home', player: 'Elisé Junior' }, { minute: 45, type: 'goal', team: 'away' }, { minute: 89, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : Gagnoa terrasse Sirocco, Nour s’incline face au Séwé, Deux Plateaux et LYS se partagent les points », 19 décembre 2026). Stade selon Mondialsport (« Ligue 2 : affiches de la 12e journée », 16 décembre 2026). Poule B, 12e journée. Buteur de Nour selon l’affiche du club publiée avec l’article : Elisé Junior (20e). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-2-plateaux-fc-lys-fc',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: '2 Plateaux FC',
    awayClub: 'LYS FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : Gagnoa terrasse Sirocco, Nour s’incline face au Séwé, Deux Plateaux et LYS se partagent les points », 19 décembre 2026). Stade selon Mondialsport (« Ligue 2 : affiches de la 12e journée », 16 décembre 2026). Poule B, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-as-divo-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-26',
    time: '15:30',
    venue: 'Stade municipal de Divo',
    homeClub: 'AS Divo',
    awayClub: 'CO Bouaflé',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Divo chute devant Bouaflé, le WAC prend le meilleur sur Deux Plateaux, le Séwé domine ESPI », 26 décembre 2026). Affiche et stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-wac-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-26',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'WAC',
    awayClub: '2 Plateaux FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Gnali Christ' }, { type: 'goal', team: 'home', player: 'Da Frédéric' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Divo chute devant Bouaflé, le WAC prend le meilleur sur Deux Plateaux, le Séwé domine ESPI », 26 décembre 2026) : Gnali Christ et Da Frédéric. Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-lys-fc-agir-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-26',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'LYS FC',
    awayClub: 'Agir FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Divo chute devant Bouaflé, le WAC prend le meilleur sur Deux Plateaux, le Séwé domine ESPI », 26 décembre 2026). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-sewe-sport-espi',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-26',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'ESPI',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 43, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Divo chute devant Bouaflé, le WAC prend le meilleur sur Deux Plateaux, le Séwé domine ESPI », 26 décembre 2026). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-sc-gagnoa-jac-angre',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'SC Gagnoa',
    awayClub: 'JAC Angré',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 62, type: 'goal', team: 'home', player: 'Koné Baky' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Gagnoa prend le meilleur sur JAC d’Angré, l’Africa cale devant Lanfiara, Siguilolo dispose de Nour », 28 décembre 2026) : Koné Baky (62e). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-fc-osa-as-athletic',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'FC OSA',
    awayClub: 'AS Athletic',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 68, type: 'goal', team: 'home', player: 'Cissé Sékou' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Gagnoa prend le meilleur sur JAC d’Angré, l’Africa cale devant Lanfiara, Siguilolo dispose de Nour », 28 décembre 2026) : Cissé Sékou (68e). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-africa-sports-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Africa Sports',
    awayClub: 'Lanfiara FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 58, type: 'goal', team: 'home', player: 'Zébéyou Emmanuel' }, { minute: 90, type: 'goal', team: 'away', player: 'Gouré' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Gagnoa prend le meilleur sur JAC d’Angré, l’Africa cale devant Lanfiara, Siguilolo dispose de Nour », 28 décembre 2026) : Zébéyou Emmanuel (58e), égalisation de Gouré (90e). Heure et stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-siguilolo-fc-nour-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '15:30',
    venue: 'Stade de la Paix, Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: 'Nour FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 25, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Gagnoa prend le meilleur sur JAC d’Angré, l’Africa cale devant Lanfiara, Siguilolo dispose de Nour », 28 décembre 2026). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-racing-club-abidjan-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'JAC Zuénoula',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 47, type: 'goal', team: 'home' }, { minute: 65, type: 'goal', team: 'away' }, { minute: 76, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (13è J) : Gagnoa prend le meilleur sur JAC d’Angré, l’Africa cale devant Lanfiara, Siguilolo dispose de Nour », 28 décembre 2026). Stade selon Mondialsport (« Ligue 2 : programme de la 13e journée », 23 décembre 2026) ; date et heure selon Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-as-tanda-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-26',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Tanda',
    awayClub: 'Leader SC Marcory',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 53, type: 'goal', team: 'away', player: 'Habib Kone' }, { minute: 75, type: 'goal', team: 'away', player: 'Habib Kone' }, { minute: 82, type: 'goal', team: 'home' }],
    source: 'Score, date, heure et stade publiés par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-denguele-fc-sirocco-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-27',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Denguélé FC',
    awayClub: 'Sirocco FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 33, type: 'goal', team: 'away' }, { minute: 87, type: 'goal', team: 'away' }, { minute: 91, type: 'goal', team: 'home' }],
    source: 'Score, date, heure et stade publiés par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Buteurs non communiqués. Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; 33e sur penalty ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-leader-foot-don-koff-fc',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-28',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Leader Foot',
    awayClub: 'Don Koff FC',
    homeScore: 3,
    awayScore: 0,
    events: [{ minute: 63, type: 'goal', team: 'home' }, { minute: 82, type: 'goal', team: 'home' }, { minute: 90, type: 'goal', team: 'home' }],
    source: 'Score, date, heure et stade publiés par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Buteurs non communiqués. Poule A, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j13-es-bingerville-rfc-aboisso',
    competitionId: 'comp-l2',
    matchday: 13,
    date: '2026-12-29',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: 'RFC Aboisso',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 27, type: 'goal', team: 'away', player: 'Abdul Bamba' }],
    source: 'Score, date, heure et stade publiés par Mondialsport (« Ligue 2 : Gagnoa et Siguilolo leaders à mi-parcours », 30 décembre 2026). Poule B, 13e journée. Score confirmé par Global Sports Archive (résultats de la 13e journée, consultés le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-don-koff-fc-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-17',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'Leader SC Marcory',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-fc-osa-lanfiara-fc',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'FC OSA',
    awayClub: 'Lanfiara FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-sirocco-fc-jac-angre',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Sirocco FC',
    awayClub: 'JAC Angré',
    homeScore: 3,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-as-athletic-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'AS Athletic',
    awayClub: 'CO Bouaflé',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-leader-foot-as-divo',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader Foot',
    awayClub: 'AS Divo',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-wac-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-17',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'WAC',
    awayClub: 'Séwé Sport',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-racing-club-abidjan-espi',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-17',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'ESPI',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-rfc-aboisso-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade Aka Aouélé, Aboisso',
    homeClub: 'RFC Aboisso',
    awayClub: '2 Plateaux FC',
    homeScore: 0,
    awayScore: 3,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-nour-fc-atlantis-fc',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Nour FC',
    awayClub: 'Atlantis FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-jac-zuenoula-agir-fc',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-18',
    time: '15:30',
    venue: 'Stade de la Paix, Bouaké',
    homeClub: 'JAC Zuénoula',
    awayClub: 'Agir FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j3-siguilolo-fc-lys-fc',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-19',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: 'LYS FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 51, type: 'goal', team: 'away', player: 'Lamine Diabaté' }, { minute: 75, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : résultats & classements au terme de la 3è journée », 20 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Poule B, 3e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-issia-wazy-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-26',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'Issia Wazy',
    awayClub: 'JAC Zuénoula',
    homeScore: 4,
    awayScore: 1,
    events: [{ minute: 15, type: 'goal', team: 'home' }, { minute: 60, type: 'goal', team: 'home' }, { minute: 72, type: 'goal', team: 'home' }, { minute: 79, type: 'goal', team: 'home' }, { minute: 86, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 4e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-wac-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-26',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'WAC',
    awayClub: 'Siguilolo FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 35, type: 'goal', team: 'away' }, { minute: 87, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 4e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j4-sewe-sport-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 4,
    date: '2026-10-27',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'ES Bingerville',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA, 2 Plateaux FC et LYS dominent les débats dans les deux poules (résultats & classements) », 28 octobre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 4e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-lanfiara-fc-as-divo',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Lanfiara FC',
    awayClub: 'AS Divo',
    homeScore: 3,
    awayScore: 1,
    events: [{ minute: 18, type: 'goal', team: 'home' }, { minute: 29, type: 'goal', team: 'home' }, { minute: 52, type: 'goal', team: 'home' }, { minute: 90, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA et Deux Plateaux FC solides leaders au terme de la 5è journée », 3 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-rfc-aboisso-issia-wazy',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade Aka Aouélé, Aboisso',
    homeClub: 'RFC Aboisso',
    awayClub: 'Issia Wazy',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA et Deux Plateaux FC solides leaders au terme de la 5è journée », 3 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-sewe-sport-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'JAC Zuénoula',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 86, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA et Deux Plateaux FC solides leaders au terme de la 5è journée », 3 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-siguilolo-fc-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: 'ES Bingerville',
    homeScore: 1,
    awayScore: 0,
    events: [{ minute: 49, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA et Deux Plateaux FC solides leaders au terme de la 5è journée », 3 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j5-racing-club-abidjan-atlantis-fc',
    competitionId: 'comp-l2',
    matchday: 5,
    date: '2026-11-01',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'Atlantis FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 : OSA et Deux Plateaux FC solides leaders au terme de la 5è journée », 3 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 5e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-leader-foot-as-athletic',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'Leader Foot',
    awayClub: 'AS Athletic',
    homeScore: 2,
    awayScore: 5,
    events: [{ minute: 6, type: 'goal', team: 'away', player: 'Roméo Kouamé' }, { minute: 14, type: 'goal', team: 'away' }, { minute: 32, type: 'goal', team: 'home', player: 'Kerioua Christ' }, { minute: 50, type: 'goal', team: 'away', player: 'Ben Soumahoro' }, { minute: 80, type: 'goal', team: 'away', player: 'Ben Soumahoro' }, { minute: 86, type: 'goal', team: 'away', player: 'Ben Soumahoro' }, { minute: 90, type: 'goal', team: 'home', player: 'Cissé Vally' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Poule A, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon L’Intelligent d’Abidjan (« Derby d’Adjamé : AS Athletic corrige Leader Foot Académie (5-2) », 9 novembre 2026), minutes selon Apex Livescore ; le 2e but de l’AS Athletic est un but contre son camp de Dramé Mohamed (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-as-divo-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Stade Katchaban Chafik, Divo',
    homeClub: 'AS Divo',
    awayClub: 'Leader SC Marcory',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-issia-wazy-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Stade du Centre de l’INPHB, Yamoussoukro',
    homeClub: 'Issia Wazy',
    awayClub: '2 Plateaux FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-rfc-aboisso-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-08',
    time: '15:30',
    venue: 'Stade Aka Aouélé, Aboisso',
    homeClub: 'RFC Aboisso',
    awayClub: 'Séwé Sport',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 6e journée. Le programme de la LFP annonçait Séwé Sport à domicile ; équipe recevante et stade retenus d’après la liste des résultats. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-wac-espi',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-09',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'WAC',
    awayClub: 'ESPI',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 44, type: 'goal', team: 'home' }, { minute: 66, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j6-lys-fc-atlantis-fc',
    competitionId: 'comp-l2',
    matchday: 6,
    date: '2026-11-10',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'LYS FC',
    awayClub: 'Atlantis FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 41, type: 'goal', team: 'away', player: 'Traoré Mankan' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (6è J) : Bouaflé et OSA se neutralisent, l’AS Athletic écrase Leader Foot, Issia fait chuter Deux Plateaux FC, Atlantis bat LYS », 12 novembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Poule B, 6e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j9-lys-fc-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 9,
    date: '2026-11-30',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'LYS FC',
    awayClub: 'ES Bingerville',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Denguélé bat Divo, l’Africa se défait de Tanda, AGIR domine Siguilolo, LYS s’offre Bingerville (résultats & classements de la 9è J) », 1er décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 9e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-denguele-fc-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-07',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Denguélé FC',
    awayClub: 'SC Gagnoa',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 43, type: 'goal', team: 'away' }, { minute: 45, type: 'goal', team: 'away', player: 'Koné Baky' }, { minute: 87, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Poule A, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Buteurs selon Apex Livescore (fiche du match), qui écrit « Koné Seydou Baky » ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-espi-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-05',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: '2 Plateaux FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-jac-zuenoula-lys-fc',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-06',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'JAC Zuénoula',
    awayClub: 'LYS FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-es-bingerville-wac',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-07',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: 'WAC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-sewe-sport-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-07',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'Racing Club Abidjan',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 46, type: 'goal', team: 'home' }, { minute: 47, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j10-nour-fc-agir-fc',
    competitionId: 'comp-l2',
    matchday: 10,
    date: '2026-12-07',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Nour FC',
    awayClub: 'Agir FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 88, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : Gagnoa se défait de Denguélé, Nour s’incline face à AGIR, WAC bat Bingerville (résultats & classements de la 10è J) », 8 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 10e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-leader-sc-marcory-jac-angre',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader SC Marcory',
    awayClub: 'JAC Angré',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 97, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa met la pression sur Gagnoa, Siguilolo prend ses distances, Tanda et Bingerville dans le dur (résultats & classements de la 11è J) », 15 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j11-wac-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 11,
    date: '2026-12-13',
    time: '15:30',
    venue: 'CNTF de Bingerville',
    homeClub: 'WAC',
    awayClub: 'JAC Zuénoula',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 43, type: 'goal', team: 'home' }, { minute: 47, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 : l’Africa met la pression sur Gagnoa, Siguilolo prend ses distances, Tanda et Bingerville dans le dur (résultats & classements de la 11è J) », 15 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 11e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-leader-foot-fc-osa',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Leader Foot',
    awayClub: 'FC OSA',
    homeScore: 3,
    awayScore: 5,
    events: [{ minute: 14, type: 'goal', team: 'away' }, { minute: 19, type: 'goal', team: 'away' }, { minute: 24, type: 'goal', team: 'away' }, { minute: 37, type: 'goal', team: 'away' }, { minute: 38, type: 'goal', team: 'away' }, { minute: 74, type: 'goal', team: 'home' }, { minute: 83, type: 'goal', team: 'home' }, { minute: 95, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-jac-angre-as-divo',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'JAC Angré',
    awayClub: 'AS Divo',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 29, type: 'goal', team: 'away' }, { minute: 69, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-leader-sc-marcory-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader SC Marcory',
    awayClub: 'CO Bouaflé',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 18, type: 'goal', team: 'away' }, { minute: 42, type: 'goal', team: 'home' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule A, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-jac-zuenoula-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'JAC Zuénoula',
    awayClub: 'ES Bingerville',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 77, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-espi-issia-wazy',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-19',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'Issia Wazy',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 72, type: 'goal', team: 'away', player: 'Kader Adjani' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Poule B, 12e journée. Buteur selon l’affiche de l’ESPI publiée par Mondialsport (19 décembre 2026) : Kader Adjani (72e). Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-siguilolo-fc-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Stade annexe de Bouaké',
    homeClub: 'Siguilolo FC',
    awayClub: 'Racing Club Abidjan',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 48, type: 'goal', team: 'home' }, { minute: 58, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; 58e sur penalty ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j12-rfc-aboisso-wac',
    competitionId: 'comp-l2',
    matchday: 12,
    date: '2026-12-20',
    time: '15:30',
    venue: 'Stade Aka Aouélé, Aboisso',
    homeClub: 'RFC Aboisso',
    awayClub: 'WAC',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 80, type: 'goal', team: 'away' }],
    source: 'Score publié par Mondialsport (« Ligue 2 (12è J) : OSA bat Leader Foot, Donkoff accroche l’Africa, Siguilolo et le Racing se neutralisent », 21 décembre 2026), avec la date et le stade ; compatible avec le classement officiel de la LFP après la 12e journée. Buteurs non communiqués. Poule B, 12e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-co-bouafle-as-tanda',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'CO Bouaflé',
    awayClub: 'AS Tanda',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 69, type: 'goal', team: 'home' }, { minute: 85, type: 'goal', team: 'away' }],
    source: 'Score rappelé par Supersport CI (« Ligue 2 (8e journée): Africa, l’heure de la révolte a sonné », 21 novembre 2026). Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule A, 7e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026). Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-fc-osa-as-divo',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'FC OSA',
    awayClub: 'AS Divo',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score rappelé par Supersport CI (« Ligue 2 ( 8e journée): La première victoire de Tanda, OSA n’avance plus », 21 novembre 2026). Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule A, 7e journée. Score confirmé par recoupement : avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours (LFP, Mondialsport, Global Sports Archive ; vérifié le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-ivoire-academie-espoir-de-koumassi',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'Ivoire Académie',
    awayClub: 'Espoir de Koumassi',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule A. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-yopougon-fc-asi-dabengourou',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'ASI d’Abengourou',
    awayClub: 'Yopougon FC',
    homeScore: 2,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule B (« Yopougon » et « ASI Abeng » dans l’article). Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-sacraboutou-jcat',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'Sacraboutou',
    awayClub: 'JCAT',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule B. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-fc-bintanan-asc-bouake',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-16',
    homeClub: 'FC Bintanan',
    awayClub: 'ASC Bouaké',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule C. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-young-stallion-etk-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'OC Taabo',
    awayClub: 'Young Stallion ETK',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule C (« Young ETK » dans l’article). Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-g27-fc-esperance-fc-bouake',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'G27 FC',
    awayClub: 'Espérance FC Bouaké',
    homeScore: 3,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule C. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-abondance-sport-fc-academy-kimbe',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'Academy Kimbe',
    awayClub: 'Abondance Sport FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule D (« AC Kimbé » dans l’article). Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-gbalet-sport-de-buyo-es-bafing',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'Gbalet Sport de Buyo',
    awayClub: 'ES Bafing',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule D. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-asc-ouragahio-marahoue-fc',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'ASC Ouragahio',
    awayClub: 'Marahoué FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule D (« ASCO » dans l’article, seul club de la poule D correspondant). Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },
  {
    slug: 'd3-j1-as-lianes-de-danane-gemelos-fc',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-18',
    homeClub: 'AS Lianes de Danané',
    awayClub: 'Gemelos FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat publié par ami-sportif.com (« Ligue de Football Amateur / Division 3 : tous les résultats de la première journée », 20 octobre 2026). 1re journée ; date et équipe recevante selon Pulse Livescore ; stade et buteurs non communiqués. Poule D. Score confirmé par Pulse Livescore (consulté le 31 décembre 2026).',
  },

  {
    slug: 'd3-j5-ivoire-academie-les-seraphins',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Songon',
    homeClub: 'Ivoire Académie',
    awayClub: 'Les Séraphins',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 5e journée.',
  },
  {
    slug: 'd3-j5-us-fermiers-international-camdine',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-23',
    time: '15:00',
    venue: 'Agnibilékrou',
    homeClub: 'US Fermiers',
    awayClub: 'International Camdine',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 5e journée.',
  },
  {
    slug: 'd3-j5-usc-bassam-efym',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-24',
    time: '15:00',
    venue: 'CNTF de Bingerville',
    homeClub: 'USC Bassam',
    awayClub: 'EFYM',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 5e journée.',
  },
  {
    slug: 'd3-j5-cosmos-fc-fc-nafana',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-24',
    time: '18:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Cosmos FC',
    awayClub: 'FC Nafana',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 5e journée.',
  },
  {
    slug: 'd3-j5-yopougon-fc-magic-system-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-21',
    time: '15:00',
    venue: 'Yopougon',
    homeClub: 'Yopougon FC',
    awayClub: 'Magic System FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 5e journée.',
  },
  {
    slug: 'd3-j5-aspea-songon-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-22',
    time: '15:00',
    venue: 'Adzopé',
    homeClub: 'ASPEA',
    awayClub: 'Songon FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 5e journée.',
  },
  {
    slug: 'd3-j5-casy-foot-sacraboutou',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-23',
    time: '15:00',
    venue: 'CNTF de Bingerville',
    homeClub: 'Casy Foot',
    awayClub: 'Sacraboutou',
    homeScore: 3,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 5e journée.',
  },
  {
    slug: 'd3-j5-asi-d-abengourou-shadrac-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-24',
    time: '15:00',
    venue: 'HKB',
    homeClub: 'ASI d’Abengourou',
    awayClub: 'Shadrac FC',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 5e journée.',
  },
  {
    slug: 'd3-j5-jcat-satellite-fc',
    competitionId: 'comp-d3',
    matchday: 5,
    date: '2026-11-25',
    time: '18:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'JCAT',
    awayClub: 'Satellite FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 5e journée.',
  },
  {
    slug: 'd3-j6-alliance-de-l-indenie-cosmos-fc',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-28',
    time: '15:00',
    venue: 'Stade Henri Konan Bédié, Abengourou',
    homeClub: 'Alliance de l’Indénié',
    awayClub: 'Cosmos FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 6e journée.',
  },
  {
    slug: 'd3-j6-fc-nafana-us-fermiers',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-28',
    time: '15:00',
    venue: 'Stade Ali Timité, Bondoukou',
    homeClub: 'FC Nafana',
    awayClub: 'US Fermiers',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 6e journée.',
  },
  {
    slug: 'd3-j6-international-camdine-les-seraphins',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-30',
    time: '15:00',
    venue: 'CNTF de Bingerville',
    homeClub: 'International Camdine',
    awayClub: 'Les Séraphins',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 6e journée.',
  },
  {
    slug: 'd3-j6-espoir-de-koumassi-efym',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-02',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Espoir de Koumassi',
    awayClub: 'EFYM',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 6e journée.',
  },
  {
    slug: 'd3-j6-usc-bassam-ivoire-academie',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-03',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'USC Bassam',
    awayClub: 'Ivoire Académie',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule A, 6e journée.',
  },
  {
    slug: 'd3-j6-sacraboutou-aspea',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Stade Ali Timité, Bondoukou',
    homeClub: 'Sacraboutou',
    awayClub: 'ASPEA',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 6e journée.',
  },
  {
    slug: 'd3-j6-satellite-fc-shadrac-fc',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-30',
    time: '15:00',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Satellite FC',
    awayClub: 'Shadrac FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 6e journée.',
  },
  {
    slug: 'd3-j6-magic-system-fc-jcat',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-01',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Magic System FC',
    awayClub: 'JCAT',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 6e journée.',
  },
  {
    slug: 'd3-j6-songon-fc-asi-d-abengourou',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-03',
    time: '15:00',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Songon FC',
    awayClub: 'ASI d’Abengourou',
    homeScore: 0,
    awayScore: 3,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule B, 6e journée.',
  },
  {
    slug: 'd3-j6-g27-fc-academie-diakite-fc',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Brofodoumé',
    homeClub: 'G27 FC',
    awayClub: 'Académie Diakité FC',
    homeScore: 4,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule C, 6e journée.',
  },
  {
    slug: 'd3-j6-max-united-fc-asc-bouake',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-01',
    time: '15:00',
    venue: 'CNTF de Bingerville',
    homeClub: 'Max United FC',
    awayClub: 'ASC Bouaké',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule C, 6e journée.',
  },
  {
    slug: 'd3-j6-young-stallion-etk-real-d-abobo',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-12-01',
    time: '15:00',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Young Stallion ETK',
    awayClub: 'Réal d’Abobo',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule C, 6e journée.',
  },
  {
    slug: 'd3-j6-asc-ouragahio-rc-daloa',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-29',
    time: '15:00',
    venue: 'Kokouezo',
    homeClub: 'ASC Ouragahio',
    awayClub: 'RC Daloa',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule D, 6e journée.',
  },
  {
    slug: 'd3-j6-zt-fc-abondance-sport-fc',
    competitionId: 'comp-d3',
    matchday: 6,
    date: '2026-11-30',
    time: '15:00',
    venue: 'Stade municipal de Divo',
    homeClub: 'ZT FC',
    awayClub: 'Abondance Sport FC',
    homeScore: 2,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et heure selon le programme de la journée ; buteurs non communiqués. Poule D, 6e journée.',
  },
  {
    slug: 'd3-j7-les-seraphins-us-fermiers',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-10',
    homeClub: 'Les Séraphins',
    awayClub: 'US Fermiers',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 7e journée.',
  },
  {
    slug: 'd3-j7-efym-international-camdine',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-09',
    homeClub: 'EFYM',
    awayClub: 'International Camdine',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 7e journée.',
  },
  {
    slug: 'd3-j7-cosmos-fc-usc-bassam',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-08',
    homeClub: 'Cosmos FC',
    awayClub: 'USC Bassam',
    homeScore: 2,
    awayScore: 4,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 7e journée.',
  },
  {
    slug: 'd3-j7-alliance-de-l-indenie-ivoire-academie',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-07',
    homeClub: 'Alliance de l’Indénié',
    awayClub: 'Ivoire Académie',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 7e journée.',
  },
  {
    slug: 'd3-j7-fc-nafana-espoir-de-koumassi',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'FC Nafana',
    awayClub: 'Espoir de Koumassi',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 7e journée.',
  },
  {
    slug: 'd3-j7-songon-fc-sacraboutou',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-08',
    homeClub: 'Songon FC',
    awayClub: 'Sacraboutou',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'd3-j7-asi-d-abengourou-satellite-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-08',
    homeClub: 'ASI d’Abengourou',
    awayClub: 'Satellite FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'd3-j7-jcat-casy-foot',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-07',
    homeClub: 'JCAT',
    awayClub: 'Casy Foot',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'd3-j7-aspea-yopougon-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'ASPEA',
    awayClub: 'Yopougon FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'd3-j7-shadrac-fc-magic-system-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-05',
    homeClub: 'Shadrac FC',
    awayClub: 'Magic System FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'd3-j7-real-d-abobo-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-10',
    homeClub: 'Réal d’Abobo',
    awayClub: 'OC Taabo',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 7e journée.',
  },
  {
    slug: 'd3-j7-asc-bouake-g27-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-07',
    homeClub: 'ASC Bouaké',
    awayClub: 'G27 FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 7e journée.',
  },
  {
    slug: 'd3-j7-max-united-fc-young-stallion-etk',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-07',
    homeClub: 'Max United FC',
    awayClub: 'Young Stallion ETK',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 7e journée.',
  },
  {
    slug: 'd3-j7-academie-tuo-football-fc-bintanan',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-05',
    homeClub: 'Académie Tuo Football',
    awayClub: 'FC Bintanan',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 7e journée.',
  },
  {
    slug: 'd3-j7-academie-diakite-fc-esperance-fc-bouake',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-05',
    homeClub: 'Académie Diakité FC',
    awayClub: 'Espérance FC Bouaké',
    homeScore: 2,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 7e journée.',
  },
  {
    slug: 'd3-j7-rc-daloa-gemelos-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-10',
    homeClub: 'RC Daloa',
    awayClub: 'Gemelos FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 7e journée.',
  },
  {
    slug: 'd3-j7-asc-ouragahio-academy-kimbe',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'ASC Ouragahio',
    awayClub: 'Academy Kimbe',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 7e journée.',
  },
  {
    slug: 'd3-j7-es-bafing-as-lianes-de-danane',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'ES Bafing',
    awayClub: 'AS Lianes de Danané',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 7e journée.',
  },
  {
    slug: 'd3-j7-gbalet-sport-de-buyo-zt-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'Gbalet Sport de Buyo',
    awayClub: 'ZT FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 7e journée.',
  },
  {
    slug: 'd3-j7-marahoue-fc-abondance-sport-fc',
    competitionId: 'comp-d3',
    matchday: 7,
    date: '2026-12-06',
    homeClub: 'Marahoué FC',
    awayClub: 'Abondance Sport FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 7e journée.',
  },
  {
    slug: 'd3-j8-cosmos-fc-efym',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-18',
    homeClub: 'Cosmos FC',
    awayClub: 'EFYM',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 8e journée.',
  },
  {
    slug: 'd3-j8-usc-bassam-les-seraphins',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-16',
    homeClub: 'USC Bassam',
    awayClub: 'Les Séraphins',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 8e journée.',
  },
  {
    slug: 'd3-j8-international-camdine-alliance-de-l-indenie',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-15',
    homeClub: 'International Camdine',
    awayClub: 'Alliance de l’Indénié',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 8e journée.',
  },
  {
    slug: 'd3-j8-ivoire-academie-fc-nafana',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'Ivoire Académie',
    awayClub: 'FC Nafana',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Monothéisme Sport (page Facebook, « Résultats du jour D3 J8 ») et Global Sports Archive ; il est le seul compatible avec leur classement et avec celui de LE COIN DU FOOT après la 5e journée. Pulse Livescore, LVScore et Sofascore affichent l’inverse (2-0). Consultés le 31 décembre 2026. Stade et buteurs non communiqués. Poule A, 8e journée.',
  },
  {
    slug: 'd3-j8-us-fermiers-espoir-de-koumassi',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'US Fermiers',
    awayClub: 'Espoir de Koumassi',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 8e journée.',
  },
  {
    slug: 'd3-j8-jcat-aspea',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-17',
    homeClub: 'JCAT',
    awayClub: 'ASPEA',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 8e journée.',
  },
  {
    slug: 'd3-j8-sacraboutou-asi-d-abengourou',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-14',
    homeClub: 'Sacraboutou',
    awayClub: 'ASI d’Abengourou',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 8e journée.',
  },
  {
    slug: 'd3-j8-yopougon-fc-songon-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-13',
    homeClub: 'Yopougon FC',
    awayClub: 'Songon FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et Sofascore, seul compatible avec le classement de Global Sports Archive après la 9e journée ; LVScore affiche 0-1. Consultés le 31 décembre 2026. Stade et buteurs non communiqués. Poule B, 8e journée.',
  },
  {
    slug: 'd3-j8-casy-foot-shadrac-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'Casy Foot',
    awayClub: 'Shadrac FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 8e journée.',
  },
  {
    slug: 'd3-j8-magic-system-fc-satellite-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'Magic System FC',
    awayClub: 'Satellite FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 8e journée.',
  },
  {
    slug: 'd3-j8-young-stallion-etk-g27-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-15',
    homeClub: 'Young Stallion ETK',
    awayClub: 'G27 FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 8e journée.',
  },
  {
    slug: 'd3-j8-oc-taabo-max-united-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-14',
    homeClub: 'OC Taabo',
    awayClub: 'Max United FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 8e journée.',
  },
  {
    slug: 'd3-j8-fc-bintanan-real-d-abobo',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-14',
    homeClub: 'FC Bintanan',
    awayClub: 'Réal d’Abobo',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 8e journée.',
  },
  {
    slug: 'd3-j8-academie-diakite-fc-asc-bouake',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'Académie Diakité FC',
    awayClub: 'ASC Bouaké',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 8e journée.',
  },
  {
    slug: 'd3-j8-esperance-fc-bouake-academie-tuo-football',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-12',
    homeClub: 'Espérance FC Bouaké',
    awayClub: 'Académie Tuo Football',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 8e journée.',
  },
  {
    slug: 'd3-j8-academy-kimbe-es-bafing',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-14',
    homeClub: 'Academy Kimbe',
    awayClub: 'ES Bafing',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 8e journée.',
  },
  {
    slug: 'd3-j8-gemelos-fc-asc-ouragahio',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-14',
    homeClub: 'Gemelos FC',
    awayClub: 'ASC Ouragahio',
    homeScore: 4,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 8e journée.',
  },
  {
    slug: 'd3-j8-as-lianes-de-danane-gbalet-sport-de-buyo',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-13',
    homeClub: 'AS Lianes de Danané',
    awayClub: 'Gbalet Sport de Buyo',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 8e journée.',
  },
  {
    slug: 'd3-j8-zt-fc-marahoue-fc',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-13',
    homeClub: 'ZT FC',
    awayClub: 'Marahoué FC',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 8e journée.',
  },
  {
    slug: 'd3-j8-abondance-sport-fc-rc-daloa',
    competitionId: 'comp-d3',
    matchday: 8,
    date: '2026-12-24',
    homeClub: 'Abondance Sport FC',
    awayClub: 'RC Daloa',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Pulse Livescore et LVScore, compatible avec le classement de Global Sports Archive après la 9e journée (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 8e journée.',
  },
  {
    slug: 'd3-j9-us-fermiers-alliance-de-l-indenie',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'US Fermiers',
    awayClub: 'Alliance de l’Indénié',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 9e journée.',
  },
  {
    slug: 'd3-j9-asi-d-abengourou-magic-system-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'ASI d’Abengourou',
    awayClub: 'Magic System FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 9e journée.',
  },
  {
    slug: 'd3-j9-sacraboutou-yopougon-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'Sacraboutou',
    awayClub: 'Yopougon FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 9e journée.',
  },
  {
    slug: 'd3-j9-academie-tuo-football-academie-diakite-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'Académie Tuo Football',
    awayClub: 'Académie Diakité FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 9e journée.',
  },
  {
    slug: 'd3-j9-esperance-fc-bouake-real-d-abobo',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'Espérance FC Bouaké',
    awayClub: 'Réal d’Abobo',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive et Pulse Livescore ; LVScore affiche 0-2. Consultés le 31 décembre 2026. Stade et buteurs non communiqués. Poule C, 9e journée.',
  },
  {
    slug: 'd3-j9-as-lianes-de-danane-abondance-sport-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'AS Lianes de Danané',
    awayClub: 'Abondance Sport FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 9e journée.',
  },
  {
    slug: 'd3-j9-es-bafing-asc-ouragahio',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'ES Bafing',
    awayClub: 'ASC Ouragahio',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 9e journée.',
  },
  {
    slug: 'd3-j9-zt-fc-academy-kimbe',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'ZT FC',
    awayClub: 'Academy Kimbe',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 9e journée.',
  },
  {
    slug: 'd3-j9-rc-daloa-gbalet-sport-de-buyo',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'RC Daloa',
    awayClub: 'Gbalet Sport de Buyo',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 9e journée.',
  },
  {
    slug: 'd3-j9-marahoue-fc-gemelos-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-20',
    homeClub: 'Marahoué FC',
    awayClub: 'Gemelos FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule D, 9e journée.',
  },
  {
    slug: 'd3-j9-espoir-de-koumassi-international-camdine',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-21',
    homeClub: 'Espoir de Koumassi',
    awayClub: 'International Camdine',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 9e journée.',
  },
  {
    slug: 'd3-j9-shadrac-fc-aspea',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-21',
    homeClub: 'Shadrac FC',
    awayClub: 'ASPEA',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 9e journée.',
  },
  {
    slug: 'd3-j9-asc-bouake-young-stallion-etk',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-21',
    homeClub: 'ASC Bouaké',
    awayClub: 'Young Stallion ETK',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 9e journée.',
  },
  {
    slug: 'd3-j9-g27-fc-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-21',
    homeClub: 'G27 FC',
    awayClub: 'OC Taabo',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 9e journée.',
  },
  {
    slug: 'd3-j9-songon-fc-jcat',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-21',
    homeClub: 'Songon FC',
    awayClub: 'JCAT',
    homeScore: 0,
    awayScore: 4,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 9e journée.',
  },
  {
    slug: 'd3-j9-usc-bassam-fc-nafana',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-22',
    homeClub: 'USC Bassam',
    awayClub: 'FC Nafana',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 9e journée.',
  },
  {
    slug: 'd3-j9-satellite-fc-casy-foot',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-23',
    homeClub: 'Satellite FC',
    awayClub: 'Casy Foot',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule B, 9e journée.',
  },
  {
    slug: 'd3-j9-les-seraphins-cosmos-fc',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-23',
    homeClub: 'Les Séraphins',
    awayClub: 'Cosmos FC',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 9e journée.',
  },
  {
    slug: 'd3-j9-efym-ivoire-academie',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-28',
    homeClub: 'EFYM',
    awayClub: 'Ivoire Académie',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule A, 9e journée.',
  },
  {
    slug: 'd3-j9-max-united-fc-fc-bintanan',
    competitionId: 'comp-d3',
    matchday: 9,
    date: '2026-12-29',
    homeClub: 'Max United FC',
    awayClub: 'FC Bintanan',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par Global Sports Archive, Pulse Livescore et LVScore (consultés le 31 décembre 2026). Stade et buteurs non communiqués. Poule C, 9e journée.',
  },
  {
    slug: 'd3-j1-alliance-de-l-indenie-efym',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-17',
    homeClub: 'Alliance de l’Indénié',
    awayClub: 'EFYM',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 1re journée.',
  },
  {
    slug: 'd3-j1-international-camdine-usc-bassam',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-11-16',
    homeClub: 'International Camdine',
    awayClub: 'USC Bassam',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Match joué en retard. Stade et buteurs non communiqués. Poule A, 1re journée.',
  },
  {
    slug: 'd3-j1-fc-nafana-les-seraphins',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-17',
    homeClub: 'FC Nafana',
    awayClub: 'Les Séraphins',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 1re journée.',
  },
  {
    slug: 'd3-j1-cosmos-fc-us-fermiers',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-11-15',
    homeClub: 'Cosmos FC',
    awayClub: 'US Fermiers',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Match joué en retard. Stade et buteurs non communiqués. Poule A, 1re journée.',
  },
  {
    slug: 'd3-j1-magic-system-fc-casy-foot',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-19',
    homeClub: 'Magic System FC',
    awayClub: 'Casy Foot',
    homeScore: 1,
    awayScore: 4,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 1re journée.',
  },
  {
    slug: 'd3-j1-songon-fc-shadrac-fc',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-20',
    homeClub: 'Songon FC',
    awayClub: 'Shadrac FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 1re journée.',
  },
  {
    slug: 'd3-j1-real-d-abobo-academie-diakite-fc',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-12-24',
    homeClub: 'Réal d’Abobo',
    awayClub: 'Académie Diakité FC',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Match joué en retard. Stade et buteurs non communiqués. Poule C, 1re journée.',
  },
  {
    slug: 'd3-j1-max-united-fc-academie-tuo-football',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-11-17',
    homeClub: 'Max United FC',
    awayClub: 'Académie Tuo Football',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Match joué en retard. Stade et buteurs non communiqués. Poule C, 1re journée.',
  },
  {
    slug: 'd3-j1-rc-daloa-zt-fc',
    competitionId: 'comp-d3',
    matchday: 1,
    date: '2026-10-20',
    homeClub: 'RC Daloa',
    awayClub: 'ZT FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 1re journée.',
  },
  {
    slug: 'd3-j2-fc-nafana-efym',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-24',
    homeClub: 'FC Nafana',
    awayClub: 'EFYM',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 2e journée.',
  },
  {
    slug: 'd3-j2-us-fermiers-usc-bassam',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-24',
    homeClub: 'US Fermiers',
    awayClub: 'USC Bassam',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 2e journée.',
  },
  {
    slug: 'd3-j2-espoir-de-koumassi-cosmos-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-27',
    homeClub: 'Espoir de Koumassi',
    awayClub: 'Cosmos FC',
    homeScore: 0,
    awayScore: 3,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 2e journée.',
  },
  {
    slug: 'd3-j2-ivoire-academie-international-camdine',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Ivoire Académie',
    awayClub: 'International Camdine',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 2e journée.',
  },
  {
    slug: 'd3-j2-les-seraphins-alliance-de-l-indenie',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Les Séraphins',
    awayClub: 'Alliance de l’Indénié',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 2e journée.',
  },
  {
    slug: 'd3-j2-jcat-yopougon-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-29',
    homeClub: 'JCAT',
    awayClub: 'Yopougon FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 2e journée.',
  },
  {
    slug: 'd3-j2-casy-foot-asi-d-abengourou',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Casy Foot',
    awayClub: 'ASI d’Abengourou',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 2e journée.',
  },
  {
    slug: 'd3-j2-songon-fc-satellite-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Songon FC',
    awayClub: 'Satellite FC',
    homeScore: 2,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 2e journée.',
  },
  {
    slug: 'd3-j2-aspea-magic-system-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'ASPEA',
    awayClub: 'Magic System FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 2e journée.',
  },
  {
    slug: 'd3-j2-shadrac-fc-sacraboutou',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-26',
    homeClub: 'Shadrac FC',
    awayClub: 'Sacraboutou',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 2e journée.',
  },
  {
    slug: 'd3-j2-asc-bouake-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-24',
    homeClub: 'ASC Bouaké',
    awayClub: 'OC Taabo',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 2e journée.',
  },
  {
    slug: 'd3-j2-academie-tuo-football-real-d-abobo',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Académie Tuo Football',
    awayClub: 'Réal d’Abobo',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 2e journée.',
  },
  {
    slug: 'd3-j2-academie-diakite-fc-young-stallion-etk',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-24',
    homeClub: 'Académie Diakité FC',
    awayClub: 'Young Stallion ETK',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 2e journée.',
  },
  {
    slug: 'd3-j2-g27-fc-fc-bintanan',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-26',
    homeClub: 'G27 FC',
    awayClub: 'FC Bintanan',
    homeScore: 3,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 2e journée.',
  },
  {
    slug: 'd3-j2-esperance-fc-bouake-max-united-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Espérance FC Bouaké',
    awayClub: 'Max United FC',
    homeScore: 4,
    awayScore: 4,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 2e journée.',
  },
  {
    slug: 'd3-j2-gbalet-sport-de-buyo-gemelos-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Gbalet Sport de Buyo',
    awayClub: 'Gemelos FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 2e journée.',
  },
  {
    slug: 'd3-j2-academy-kimbe-marahoue-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Academy Kimbe',
    awayClub: 'Marahoué FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 2e journée.',
  },
  {
    slug: 'd3-j2-abondance-sport-fc-asc-ouragahio',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'Abondance Sport FC',
    awayClub: 'ASC Ouragahio',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 2e journée.',
  },
  {
    slug: 'd3-j2-es-bafing-rc-daloa',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-26',
    homeClub: 'ES Bafing',
    awayClub: 'RC Daloa',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 2e journée.',
  },
  {
    slug: 'd3-j2-as-lianes-de-danane-zt-fc',
    competitionId: 'comp-d3',
    matchday: 2,
    date: '2026-10-25',
    homeClub: 'AS Lianes de Danané',
    awayClub: 'ZT FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 2e journée.',
  },
  {
    slug: 'd3-j3-efym-les-seraphins',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-30',
    homeClub: 'EFYM',
    awayClub: 'Les Séraphins',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 3e journée.',
  },
  {
    slug: 'd3-j3-usc-bassam-espoir-de-koumassi',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-06',
    homeClub: 'USC Bassam',
    awayClub: 'Espoir de Koumassi',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 3e journée.',
  },
  {
    slug: 'd3-j3-us-fermiers-ivoire-academie',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-31',
    homeClub: 'US Fermiers',
    awayClub: 'Ivoire Académie',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 3e journée.',
  },
  {
    slug: 'd3-j3-international-camdine-cosmos-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-31',
    homeClub: 'International Camdine',
    awayClub: 'Cosmos FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 3e journée.',
  },
  {
    slug: 'd3-j3-alliance-de-l-indenie-fc-nafana',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-31',
    homeClub: 'Alliance de l’Indénié',
    awayClub: 'FC Nafana',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 3e journée.',
  },
  {
    slug: 'd3-j3-casy-foot-aspea',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-05',
    homeClub: 'Casy Foot',
    awayClub: 'ASPEA',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 3e journée.',
  },
  {
    slug: 'd3-j3-asi-d-abengourou-jcat',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-02',
    homeClub: 'ASI d’Abengourou',
    awayClub: 'JCAT',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 3e journée.',
  },
  {
    slug: 'd3-j3-sacraboutou-satellite-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'Sacraboutou',
    awayClub: 'Satellite FC',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 3e journée.',
  },
  {
    slug: 'd3-j3-magic-system-fc-songon-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-02',
    homeClub: 'Magic System FC',
    awayClub: 'Songon FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 3e journée.',
  },
  {
    slug: 'd3-j3-yopougon-fc-shadrac-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-07',
    homeClub: 'Yopougon FC',
    awayClub: 'Shadrac FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 3e journée.',
  },
  {
    slug: 'd3-j3-asc-bouake-academie-tuo-football',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-31',
    homeClub: 'ASC Bouaké',
    awayClub: 'Académie Tuo Football',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 3e journée.',
  },
  {
    slug: 'd3-j3-young-stallion-etk-esperance-fc-bouake',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-02',
    homeClub: 'Young Stallion ETK',
    awayClub: 'Espérance FC Bouaké',
    homeScore: 3,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 3e journée.',
  },
  {
    slug: 'd3-j3-fc-bintanan-oc-taabo',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-10-31',
    homeClub: 'FC Bintanan',
    awayClub: 'OC Taabo',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 3e journée.',
  },
  {
    slug: 'd3-j3-max-united-fc-academie-diakite-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-04',
    homeClub: 'Max United FC',
    awayClub: 'Académie Diakité FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 3e journée.',
  },
  {
    slug: 'd3-j3-real-d-abobo-g27-fc',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'Réal d’Abobo',
    awayClub: 'G27 FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 3e journée.',
  },
  {
    slug: 'd3-j3-gemelos-fc-academy-kimbe',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-02',
    homeClub: 'Gemelos FC',
    awayClub: 'Academy Kimbe',
    homeScore: 3,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 3e journée.',
  },
  {
    slug: 'd3-j3-abondance-sport-fc-gbalet-sport-de-buyo',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'Abondance Sport FC',
    awayClub: 'Gbalet Sport de Buyo',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 3e journée.',
  },
  {
    slug: 'd3-j3-marahoue-fc-es-bafing',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'Marahoué FC',
    awayClub: 'ES Bafing',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 3e journée.',
  },
  {
    slug: 'd3-j3-rc-daloa-as-lianes-de-danane',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'RC Daloa',
    awayClub: 'AS Lianes de Danané',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 3e journée.',
  },
  {
    slug: 'd3-j3-zt-fc-asc-ouragahio',
    competitionId: 'comp-d3',
    matchday: 3,
    date: '2026-11-01',
    homeClub: 'ZT FC',
    awayClub: 'ASC Ouragahio',
    homeScore: 4,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 3e journée.',
  },
  {
    slug: 'd3-j4-efym-us-fermiers',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-19',
    homeClub: 'EFYM',
    awayClub: 'US Fermiers',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Match joué en retard. Stade et buteurs non communiqués. Poule A, 4e journée.',
  },
  {
    slug: 'd3-j4-alliance-de-l-indenie-usc-bassam',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-10',
    homeClub: 'Alliance de l’Indénié',
    awayClub: 'USC Bassam',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 4e journée.',
  },
  {
    slug: 'd3-j4-cosmos-fc-ivoire-academie',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-10',
    homeClub: 'Cosmos FC',
    awayClub: 'Ivoire Académie',
    homeScore: 0,
    awayScore: 5,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 4e journée.',
  },
  {
    slug: 'd3-j4-les-seraphins-espoir-de-koumassi',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-16',
    homeClub: 'Les Séraphins',
    awayClub: 'Espoir de Koumassi',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Match joué en retard. Stade et buteurs non communiqués. Poule A, 4e journée.',
  },
  {
    slug: 'd3-j4-fc-nafana-international-camdine',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-09',
    homeClub: 'FC Nafana',
    awayClub: 'International Camdine',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de LE COIN DU FOOT après la 5e journée et avec celui de Global Sports Archive après la 9e. Stade et buteurs non communiqués. Poule A, 4e journée.',
  },
  {
    slug: 'd3-j4-songon-fc-casy-foot',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-13',
    homeClub: 'Songon FC',
    awayClub: 'Casy Foot',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 4e journée.',
  },
  {
    slug: 'd3-j4-satellite-fc-yopougon-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-11',
    homeClub: 'Satellite FC',
    awayClub: 'Yopougon FC',
    homeScore: 4,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 4e journée.',
  },
  {
    slug: 'd3-j4-shadrac-fc-jcat',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-19',
    homeClub: 'Shadrac FC',
    awayClub: 'JCAT',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Match joué en retard. Stade et buteurs non communiqués. Poule B, 4e journée.',
  },
  {
    slug: 'd3-j4-aspea-asi-d-abengourou',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-09',
    homeClub: 'ASPEA',
    awayClub: 'ASI d’Abengourou',
    homeScore: 2,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 4e journée.',
  },
  {
    slug: 'd3-j4-sacraboutou-magic-system-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'Sacraboutou',
    awayClub: 'Magic System FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule B, 4e journée.',
  },
  {
    slug: 'd3-j4-oc-taabo-academie-diakite-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'OC Taabo',
    awayClub: 'Académie Diakité FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 4e journée.',
  },
  {
    slug: 'd3-j4-academie-tuo-football-g27-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'Académie Tuo Football',
    awayClub: 'G27 FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 4e journée.',
  },
  {
    slug: 'd3-j4-young-stallion-etk-fc-bintanan',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-11',
    homeClub: 'Young Stallion ETK',
    awayClub: 'FC Bintanan',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 4e journée.',
  },
  {
    slug: 'd3-j4-real-d-abobo-max-united-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-13',
    homeClub: 'Réal d’Abobo',
    awayClub: 'Max United FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 4e journée.',
  },
  {
    slug: 'd3-j4-esperance-fc-bouake-asc-bouake',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'Espérance FC Bouaké',
    awayClub: 'ASC Bouaké',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule C, 4e journée.',
  },
  {
    slug: 'd3-j4-gemelos-fc-abondance-sport-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'Gemelos FC',
    awayClub: 'Abondance Sport FC',
    homeScore: 1,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 4e journée.',
  },
  {
    slug: 'd3-j4-es-bafing-zt-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-09',
    homeClub: 'ES Bafing',
    awayClub: 'ZT FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 4e journée.',
  },
  {
    slug: 'd3-j4-academy-kimbe-rc-daloa',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-09',
    homeClub: 'Academy Kimbe',
    awayClub: 'RC Daloa',
    homeScore: 1,
    awayScore: 3,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 4e journée.',
  },
  {
    slug: 'd3-j4-gbalet-sport-de-buyo-marahoue-fc',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'Gbalet Sport de Buyo',
    awayClub: 'Marahoué FC',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 4e journée.',
  },
  {
    slug: 'd3-j4-asc-ouragahio-as-lianes-de-danane',
    competitionId: 'comp-d3',
    matchday: 4,
    date: '2026-11-08',
    homeClub: 'ASC Ouragahio',
    awayClub: 'AS Lianes de Danané',
    homeScore: 0,
    awayScore: 2,
    events: [{ type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score et date publiés par Pulse Livescore (consulté le 31 décembre 2026) ; compatible avec le classement de Global Sports Archive après la 9e journée. Stade et buteurs non communiqués. Poule D, 4e journée.',
  },
  {
    slug: 'l2-j1-denguele-fc-jac-angre',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-05',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Denguélé FC',
    awayClub: 'JAC Angré',
    homeScore: 2,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026) et ami-sportif.com (2 octobre 2026). Buteurs non communiqués. Poule A, 1re journée.',
  },
  {
    slug: 'l2-j1-as-tanda-as-divo',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-07',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'AS Tanda',
    awayClub: 'AS Divo',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026) et ami-sportif.com (2 octobre 2026). Poule A, 1re journée.',
  },
  {
    slug: 'l2-j1-espi-siguilolo-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-05',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'Siguilolo FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026) et ami-sportif.com (2 octobre 2026). Buteurs non communiqués. Poule B, 1re journée.',
  },
  {
    slug: 'l2-j1-sewe-sport-atlantis-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-05',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Séwé Sport',
    awayClub: 'Atlantis FC',
    homeScore: 2,
    awayScore: 4,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026) et ami-sportif.com (2 octobre 2026). Buteurs non communiqués. Poule B, 1re journée.',
  },
  {
    slug: 'l2-j1-es-bingerville-2-plateaux-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-08',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: '2 Plateaux FC',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 1ère journée », 30 septembre 2026) et ami-sportif.com (2 octobre 2026). Poule B, 1re journée.',
  },
  {
    slug: 'l2-j3-es-bingerville-issia-wazy',
    competitionId: 'comp-l2',
    matchday: 3,
    date: '2026-10-21',
    time: '15:30',
    venue: 'Complexe sportif de Bingerville',
    homeClub: 'ES Bingerville',
    awayClub: 'Issia Wazy',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par 10namic.ci (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (20 octobre 2026) et Yakro sport (Facebook). Poule B, 3e journée.',
  },
  {
    slug: 'l2-j7-leader-sc-marcory-sc-gagnoa',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Leader SC Marcory',
    awayClub: 'SC Gagnoa',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 45, type: 'goal', team: 'away', player: 'Traoré Ibrahim' }, { minute: 77, type: 'goal', team: 'away', player: 'Koné Baky' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule A, 7e journée. Buteurs selon Ivoire.ci (« Deux Plateaux FC conforte son fauteuil de leader… », 16 novembre 2026) et Apex Livescore, qui donne la 75e pour le second but (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-don-koff-fc-as-athletic',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'Don Koff FC',
    awayClub: 'AS Athletic',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 59, type: 'goal', team: 'away', player: 'Yves Wongbe' }, { minute: 82, type: 'goal', team: 'home' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule A, 7e journée. Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-sirocco-fc-leader-foot',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '15:30',
    venue: 'Stade Auguste Denise, San-Pédro',
    homeClub: 'Sirocco FC',
    awayClub: 'Leader Foot',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 38, type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule A, 7e journée. Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-lanfiara-fc-denguele-fc',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'Lanfiara FC',
    awayClub: 'Denguélé FC',
    homeScore: 0,
    awayScore: 2,
    events: [{ minute: 12, type: 'goal', team: 'away' }, { minute: 86, type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule A, 7e journée. Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-jac-angre-africa-sports',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-15',
    time: '18:00',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: 'JAC Angré',
    awayClub: 'Africa Sports',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule A, 7e journée.',
  },
  {
    slug: 'l2-j7-nour-fc-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeClub: 'Nour FC',
    awayClub: 'JAC Zuénoula',
    homeScore: 1,
    awayScore: 2,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }, { type: 'goal', team: 'away' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule B, 7e journée.',
  },
  {
    slug: 'l2-j7-racing-club-abidjan-lys-fc',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Parc des Sports de Treichville',
    homeClub: 'Racing Club Abidjan',
    awayClub: 'LYS FC',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 18, type: 'goal', team: 'away', player: 'Assomption Bamory' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule B, 7e journée. Buteurs selon Apex Livescore (fiche du match) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-agir-fc-issia-wazy',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeClub: 'Agir FC',
    awayClub: 'Issia Wazy',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 37, type: 'goal', team: 'away', player: 'Steven Paha' }, { minute: 50, type: 'goal', team: 'home', player: 'Marico Hugud' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule B, 7e journée. Buteurs selon Ivoire.ci (« Deux Plateaux FC conforte son fauteuil de leader… », 16 novembre 2026) (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-2-plateaux-fc-sewe-sport',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Stade Robert Champroux, Marcory',
    homeClub: '2 Plateaux FC',
    awayClub: 'Séwé Sport',
    homeScore: 2,
    awayScore: 1,
    events: [{ minute: 19, type: 'goal', team: 'home' }, { minute: 49, type: 'goal', team: 'away' }, { minute: 53, type: 'goal', team: 'home' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule B, 7e journée. Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-espi-es-bingerville',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Stade du Lycée scientifique, Yamoussoukro',
    homeClub: 'ESPI',
    awayClub: 'ES Bingerville',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 14, type: 'goal', team: 'away' }, { minute: 52, type: 'goal', team: 'home' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Buteurs non communiqués. Poule B, 7e journée. Minutes des buts sans buteur selon Apex Livescore (fiche du match ; relevé le 31 décembre 2026).',
  },
  {
    slug: 'l2-j7-atlantis-fc-wac',
    competitionId: 'comp-l2',
    matchday: 7,
    date: '2026-11-14',
    time: '15:30',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeClub: 'Atlantis FC',
    awayClub: 'WAC',
    homeScore: 2,
    awayScore: 0,
    events: [{ minute: 30, type: 'goal', team: 'home', player: 'Mory Doumbia' }, { minute: 65, type: 'goal', team: 'home' }],
    source: 'Score publié par 10namic.ci et Pulse Livescore (consulté le 31 décembre 2026) ; avec les autres résultats saisis, il redonne exactement le classement de la Ligue 2 à mi-parcours. Date, heure, stade et équipe recevante selon Mondialsport (« Ligue 2 : le programme complet de la 7è journée », 13 novembre 2026). Poule B, 7e journée. Buteurs selon Apex Livescore (fiche du match) ; les autres buteurs ne sont pas publiés (relevé le 31 décembre 2026).',
  },
  {
    slug: 'l1-j3-soa-isca-inova',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-12',
    homeClub: 'SOA',
    awayClub: 'ISCA Inova',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeScore: 1,
    awayScore: 0,
    events: [{ type: 'goal', team: 'home', player: 'Traoré Idriss' }],
    source: 'Résultat réel confirmé par Sport-Ivoire (« 20 buts inscrits lors de la 3e journée ») et le compte rendu de la 3e journée (ami-sportif.com / Le Patriote) : but d’Idriss Traoré.',
  },
  {
    slug: 'l1-j3-co-korhogo-us-tchologo',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-12',
    homeClub: 'CO Korhogo',
    awayClub: 'US Tchologo',
    venue: 'Stade Amadou Gon Coulibaly, Korhogo',
    homeScore: 3,
    awayScore: 3,
    events: [
      { minute: 16, type: 'goal', team: 'away', player: 'Michel Ahouo' },
      { minute: 45, type: 'goal', team: 'home', player: 'Moustapha Ibrahim' },
      { minute: 49, type: 'goal', team: 'away', player: 'Abroulaye Soumahoro' },
      { minute: 56, type: 'goal', team: 'home', player: 'Djibril Traoré' },
      { minute: 73, type: 'goal', team: 'home', player: 'Blaty Mohamed Bamba' },
      { minute: 91, type: 'goal', team: 'away', player: 'Brice Kanga' },
    ],
    source: 'Résultat réel confirmé par Sport-Ivoire, Foot Africa (« le derby du Nord accouche d’un festival de buts ») et DailySports : nul 3-3, égalisation de Brice Kanga à la 90+1.',
  },
  {
    slug: 'l1-j3-ofc-adiake-zoman-fc',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-12',
    homeClub: 'OFC Adiaké',
    awayClub: 'Zoman FC',
    homeScore: 1,
    awayScore: 2,
    events: [{ minute: 8, type: 'goal', team: 'away', player: 'Ahmed Assoko' }, { minute: 88, type: 'goal', team: 'away', player: 'Tre Degrange' }, { type: 'goal', team: 'home' }],
    source: 'Résultat réel confirmé par Supersport CI (« L’OFC Adiaké chute à nouveau face à Zoman FC ») et Sport-Ivoire : victoire 2-1 de Zoman FC (3e journée, lundi 12 octobre 2026 à 15h30 au CNTF de Bingerville, selon la feuille de match officielle). Buteurs selon Mondialsport (« Ligue 1 LONACI (3è J) : Zoman s’offre Adiaké, la SOA domine ISCA, match nul spectaculaire entre Korhogo et Tchologo »), 12 octobre 2026 : Ahmed Assoko (8e) et Tre Degrange (88e) pour Zoman ; buteur d’Adiaké (fin de match) non communiqué.',
  },
  {
    slug: 'l1-j3-fc-mouna-sol-fc',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-11',
    homeClub: 'FC Mouna',
    awayClub: 'SOL FC',
    venue: 'Complexe sportif de Bingerville',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 6, type: 'goal', team: 'away', player: 'N’Guessan Michel' }],
    source: 'Résultat réel confirmé par Sport-Ivoire et DailySports : SOL FC s’impose 1-0 (but dans les premières minutes), 2e victoire consécutive (3e journée). Buteur selon Mondialsport (« Ligue 1 LONACI (3è J) : SOL bat Mouna, le Stella et Yamoussoukro se neutralisent »), 12 octobre 2026 : N’Guessan Michel (6e).',
  },
  {
    slug: 'l1-j3-stella-club-yakro-fc',
    competitionId: 'comp-l1',
    matchday: 3,
    date: '2026-10-11',
    homeClub: 'Stella Club',
    awayClub: 'Yakro FC',
    venue: 'Stade Olympique Alassane Ouattara (Ebimpé)',
    homeScore: 1,
    awayScore: 1,
    events: [{ minute: 16, type: 'goal', team: 'home', player: 'Diarrassouba' }, { minute: 45, type: 'goal', team: 'away', player: 'Jonathan Gbakagnan' }],
    source: 'Résultat réel confirmé par Supersport CI et Sport-Ivoire : Diarrassouba ouvre le score (16e), Jonathan Gbakagnan égalise (45e) pour Yakro FC (3e journée).',
  },
  {
    slug: 'l2-j1-africa-sports-leader-sc-marcory',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'Africa Sports',
    awayClub: 'Leader SC Marcory',
    venue: 'Stade Robert Champroux, Marcory',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par Supersport CI, L’Infodrome, ami-sportif.com et Foot Africa : match nul et vierge en ouverture de la poule A.',
  },
  {
    slug: 'l2-j1-sc-gagnoa-co-bouafle',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'SC Gagnoa',
    awayClub: 'CO Bouaflé',
    venue: 'Stade Biaka Boda, Gagnoa',
    homeScore: 4,
    awayScore: 0,
    events: [{ minute: 10, type: 'goal', team: 'home', player: 'Thiago' }, { minute: 42, type: 'goal', team: 'home', player: 'Gonazo' }, { minute: 54, type: 'goal', team: 'home', player: 'Nabyl' }, { minute: 63, type: 'goal', team: 'home', player: 'Koné' }],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par ami-sportif.com et Foot Africa : large victoire du SC Gagnoa en poule A. Buteurs selon Mondialsport (« Ligue 2 : le SC Gagnoa écrase le CO Bouaflé, Leader SC accroche l’Africa, LYS s’offre Issia, Aboisso chute face à Zuenoula », 5 octobre 2026) : Thiago (10e), Gonazo (42e), Nabyl (54e) et Koné (63e), noms tels que publiés.',
  },
  {
    slug: 'l2-j1-nour-fc-racing-club-abidjan',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'Nour FC',
    awayClub: 'Racing Club Abidjan',
    venue: 'Stade Laurent Pokou, San-Pédro',
    homeScore: 0,
    awayScore: 0,
    events: [],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par ami-sportif.com et Foot Africa : match nul et vierge en poule B.',
  },
  {
    slug: 'l2-j1-rfc-aboisso-jac-zuenoula',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'RFC Aboisso',
    awayClub: 'JAC Zuénoula',
    venue: 'Stade Aka Aouélé, Aboisso',
    homeScore: 0,
    awayScore: 1,
    events: [{ type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par ami-sportif.com et Foot Africa : victoire 1-0 du promu JAC Zuénoula à Aboisso (poule B).',
  },
  {
    slug: 'l2-j1-issia-wazy-lys-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'Issia Wazy',
    awayClub: 'LYS FC',
    venue: 'Stade Charles Konan Banny, Yamoussoukro',
    homeScore: 0,
    awayScore: 1,
    events: [{ minute: 75, type: 'goal', team: 'away', player: 'Abdul' }],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par ami-sportif.com et Foot Africa : victoire 1-0 du LYS Sassandra (poule B). Buteur selon l’affiche du LYS publiée par Mondialsport (5 octobre 2026) : Abdul (75e).',
  },
  {
    slug: 'l2-j1-wac-agir-fc',
    competitionId: 'comp-l2',
    matchday: 1,
    date: '2026-10-04',
    homeClub: 'WAC',
    awayClub: 'Agir FC',
    venue: 'Stade Robert Champroux, Marcory',
    homeScore: 3,
    awayScore: 1,
    events: [{ type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'home' }, { type: 'goal', team: 'away' }],
    source: 'Résultat réel de la 1re journée de Ligue 2 2026-2027, confirmé par ami-sportif.com et Foot Africa : victoire 3-1 du WAC face à l’Agir FC de Guibéroua (poule B).',
  },
]

export function getClubByName(name: string) {
  return clubs.find((c) => c.name === name)
}

export function realLigue1Standings(): StandingRow[] {
  const rows = new Map<string, StandingRow>()
  for (const m of realLigue1Matches) {
    for (const name of [m.homeClub, m.awayClub]) {
      const clubId = getClubByName(name)?.id
      if (clubId && !rows.has(clubId)) rows.set(clubId, { clubId, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 })
    }
    const homeId = getClubByName(m.homeClub)?.id
    const awayId = getClubByName(m.awayClub)?.id
    const home = homeId ? rows.get(homeId) : undefined
    const away = awayId ? rows.get(awayId) : undefined
    if (!home || !away) continue
    home.played++; away.played++
    home.goalsFor += m.homeScore; home.goalsAgainst += m.awayScore
    away.goalsFor += m.awayScore; away.goalsAgainst += m.homeScore
    if (m.homeScore > m.awayScore) { home.won++; home.points += 3; away.lost++ }
    else if (m.homeScore < m.awayScore) { away.won++; away.points += 3; home.lost++ }
    else { home.drawn++; away.drawn++; home.points++; away.points++ }
  }
  return [...rows.values()].sort((a, b) => b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst))
}

export function getRealLeagueMatch(slug: string) {
  return realLigue1Matches.find((m) => m.slug === slug)
}

export function realLeagueMatchesForClub(clubName: string) {
  return realLigue1Matches.filter((m) => m.homeClub === clubName || m.awayClub === clubName)
}

export function realLigue1LatestMatchday() {
  return realLigue1Matches.filter((m) => m.competitionId === 'comp-l1').reduce((max, m) => Math.max(max, m.matchday), 0)
}

export function realLigue1TopScorers(): { player: string; club: string; goals: number }[] {
  const tally = new Map<string, { player: string; club: string; goals: number }>()
  for (const m of realLigue1Matches) {
    if (m.competitionId !== 'comp-l1') continue
    for (const e of m.events) {
      if (e.type !== 'goal' || !e.player) continue
      const club = e.team === 'home' ? m.homeClub : m.awayClub
      const key = `${e.player}|${club}`
      const row = tally.get(key) ?? { player: e.player, club, goals: 0 }
      row.goals++
      tally.set(key, row)
    }
  }
  return [...tally.values()].sort((a, b) => b.goals - a.goals)
}

/** Meilleurs buteurs d'une compétition, calculés à partir des matchs (résultats
 *  réels et feuilles de match publiées). */
export function scorersFromMatches(competitionId: string): { player: string; club: string; goals: number; penalties: number; slug?: string }[] {
  const tally = new Map<string, { player: string; club: string; goals: number; penalties: number; slug?: string }>()
  for (const m of matches) {
    if (m.competitionId !== competitionId || m.status !== 'Terminé') continue
    for (const e of m.events) {
      if (e.type !== 'goal') continue
      const p = e.playerId ? players.find((x) => x.id === e.playerId) : undefined
      const name = p?.name ?? e.detail?.replace(/\s*\(sur penalty\)\s*/i, '').trim()
      if (!name) continue
      const club = clubs.find((c) => c.id === (e.team === 'home' ? m.homeClubId : m.awayClubId))?.name ?? ''
      const key = `${name}|${club}`
      const row = tally.get(key) ?? { player: name, club, goals: 0, penalties: 0, slug: p?.slug }
      row.goals++
      if (e.penalty || /\(sur penalty\)/i.test(e.detail ?? '')) row.penalties++
      tally.set(key, row)
    }
  }
  return [...tally.values()].sort((a, b) => b.goals - a.goals || a.player.localeCompare(b.player))
}

/** Part des buts dont le buteur est connu, pour afficher la couverture du classement. */
export function goalCoverage(competitionId = 'comp-l1'): { goals: number; attributed: number; assists: number; matches: number } {
  let goals = 0, attributed = 0, n = 0
  for (const m of matches) {
    if (m.competitionId !== competitionId || m.status !== 'Terminé') continue
    n++
    goals += (m.homeScore ?? 0) + (m.awayScore ?? 0)
    for (const e of m.events) if (e.type === 'goal' && (e.playerId || e.detail)) attributed++
  }
  return { goals, attributed, assists: realLigue1TopAssists(competitionId).reduce((sum, r) => sum + r.assists, 0), matches: n }
}

export function realLigue1TopAssists(competitionId = 'comp-l1'): { player: string; club: string; assists: number }[] {
  const tally = new Map<string, { player: string; club: string; assists: number }>()
  for (const m of realLigue1Matches) {
    if (m.competitionId !== competitionId) continue
    for (const e of m.events) {
      if (e.type !== 'goal' || !e.assist) continue
      const club = e.team === 'home' ? m.homeClub : m.awayClub
      const key = `${e.assist}|${club}`
      const row = tally.get(key) ?? { player: e.assist, club, assists: 0 }
      row.assists++
      tally.set(key, row)
    }
  }
  return [...tally.values()].sort((a, b) => b.assists - a.assists)
}

function normalizePersonName(name: string) {
  return name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim().toLowerCase()
}


// Les statistiques des joueurs sont recalculées à partir des matchs joués
// (voir recomputeMatchStats, appelé après la conversion des matchs plus bas).

// ---------------------------------------------------------------------------
// Ligue 1 — prochains matchs réels : affiches officielles publiées par la FIF.
// Date, heure et stade restent « à confirmer » tant qu'ils ne sont pas
// officiellement communiqués.
// ---------------------------------------------------------------------------
export interface RealLeagueFixture {
  slug: string
  competitionId: string
  matchday: number
  /** AAAA-MM-JJ ; absent tant que la date n'est pas officielle. */
  date?: string
  time?: string
  venue?: string
  homeClub: string
  awayClub: string
  /** Source / précision affichée sur la fiche du match. */
  note?: string
  /** Match reporté (nouvelle date non communiquée). */
  postponed?: boolean
}

// 2e journée : du dimanche 4 au mercredi 7 octobre 2026 (ami-sportif.com,
// 2 octobre 2026). Date et heure renseignées seulement lorsqu'elles ont été
// annoncées match par match ; les autres restent « à confirmer ». Les matchs
// joués passent dans realLigue1Matches.
const LIGUE1_J2_PAIRINGS: { home: string; away: string; date?: string; time?: string; venue?: string; postponed?: boolean; note?: string }[] = [
]

// 3e journée : du samedi 10 au mardi 13 octobre 2026 — programme publié par
// ami-sportif.com (8 octobre 2026), affiches confirmées par DailySports et
// Supersport CI. Heure laissée « à confirmer » quand elle n'est pas annoncée
// ou quand les sources divergent (ASEC – AFAD : 18h00 ou 15h30).
const J3_NOTE = 'Ligue 1 LONACI 2026-2027, 3e journée (10-13 octobre 2026), programme publié par ami-sportif.com, affiche confirmée par DailySports.'
const LIGUE1_J3_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

// 4e journée : du dimanche 18 au jeudi 29 octobre 2026 — programme publié par
// DailySports (« Ligue 1 ivoirienne : le programme complet de la 4e journée »,
// source unique). FC San Pedro et l'ASEC Mimosas, engagés en Ligue des
// champions CAF, jouent le 29 octobre. Heures non communiquées.
const J4_NOTE = 'Ligue 1 LONACI 2026-2027, 4e journée (18-29 octobre 2026), programme publié par DailySports (source unique), heure à confirmer.'
const LIGUE1_J4_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

// 5e journée : du vendredi 23 octobre au dimanche 1er novembre 2026 — programme
// officiel de la Ligue de Football Professionnel (dates, heures, stades),
// annoncé aussi par ami-sportif.com et DailySports. Susceptible de modifications.
const J5_NOTE = 'Ligue 1 LONACI 2026-2027, 5e journée, programme officiel de la LFP (susceptible de modifications).'
const LIGUE1_J5_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

// 6e journée : du vendredi 6 au dimanche 8 novembre 2026 — programme publié par
// ami-sportif.com (30 octobre 2026).
const J6_NOTE = 'Ligue 1 LONACI 2026-2027, 6e journée, programme publié par ami-sportif.com (30 octobre 2026), susceptible de modifications.'
const LIGUE1_J6_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

// 8e journée : seule l'affiche Stade d'Abidjan – ASEC Mimosas est annoncée
// (ami-sportif.com, 1er décembre 2026), date et heure non communiquées.
const J8_NOTE = 'Ligue 1 LONACI 2026-2027, 8e journée (4-6 décembre 2026), programme publié par ami-sportif.com (5 décembre 2026) et Footlive.'
const LIGUE1_J8_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

const J9_NOTE = 'Ligue 1 LONACI 2026-2027, 9e journée (12-13 décembre 2026), programme publié par Footlive (10 décembre 2026) et Supersport CI (12 décembre 2026, lieux et rencontre ISCA – CO Korhogo) ; susceptible de modifications.'
const LIGUE1_J9_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
  { home: 'Bouaké FC', away: 'ES Agboville', postponed: true, note: `${J9_NOTE} Footlive a affiché 0-0 le 13 décembre, mais la rencontre a été reportée (Supersport CI (« Ligue 1 (Le point après la 9e journée) : Le trône bouge, le Stella s’installe », 16 décembre 2026), qui la cite parmi « les deux rencontres reportées de cette 9e journée »), nouvelle date non communiquée.` },
  { home: 'US Tchologo', away: 'Zoman FC', postponed: true, note: `${J9_NOTE} Footlive a affiché 0-0 le 13 décembre, mais la rencontre a été reportée (Supersport CI (« Ligue 1 (Le point après la 9e journée) : Le trône bouge, le Stella s’installe », 16 décembre 2026), qui la cite parmi « les deux rencontres reportées de cette 9e journée »), nouvelle date non communiquée.` },
]

const J10_NOTE = 'Ligue 1 LONACI 2026-2027, 10e journée (18-20 décembre 2026), programme publié par Footlive (18 décembre 2026) ; ES Agboville – SOA à Ebimpé selon Supersport CI (« Ligue 1 (10e journée) : Agboville, la SOA veut marcher sur Ebimpé », 18 décembre 2026) ; Stella – Mouna, ISCA – OFC Adiaké, Stade d’Abidjan – AFAD et Yakro – Tchologo (16h) : lieux et horaires selon ami-sportif.com (« Ligue 1 Lonaci 2026 : le Stella Club veut conforter son fauteuil de leader lors de la 10e journée », 18 décembre 2026) ; susceptible de modifications.'
const LIGUE1_J10_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
]

const J11_NOTE = 'Ligue 1 LONACI 2026-2027, 11e journée (26-28 décembre 2026), programme publié par Footlive (page de la Ligue 1 ivoirienne, 25 décembre 2026) ; stades non communiqués ; 8e affiche (ISCA Inova – Stade d’Abidjan, 27 décembre) apparue ensuite sur Footlive ; susceptible de modifications.'
const LIGUE1_J11_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = []

const J12_NOTE = 'Ligue 1 LONACI 2026-2027, 12e journée (2-5 janvier 2027), programme publié par Mondialsport (« Ligue LONACI (12è J) : Zoman défie l’ASEC, Bouaké reçoit Yamoussoukro, l’AFAD rencontre SOL, duel de mal classés entre Korhogo et Adiaké », 31 décembre 2026 ; l’article écrit « janvier 2026 », mais les jours de la semaine sont ceux de 2027) ; source unique, susceptible de modifications.'
// Pulse Livescore et LVScore inscrivent FC Mouna comme équipe recevante du 2 janvier ; ordre de Mondialsport conservé.
const LIGUE1_J12_PAIRINGS: typeof LIGUE1_J2_PAIRINGS = [
  { home: 'ISCA Inova', away: 'FC Mouna', date: '2027-01-02', time: '15:30', venue: 'Complexe sportif de Bingerville', note: J12_NOTE },
  { home: 'Bouaké FC', away: 'Yakro FC', date: '2027-01-03', time: '15:30', venue: 'Stade de la Paix, Bouaké', note: J12_NOTE },
  { home: 'US Tchologo', away: 'SOA', date: '2027-01-03', time: '15:30', venue: 'Stade Amadou Gon Coulibaly, Korhogo', note: J12_NOTE },
  { home: 'FC San Pedro', away: 'Stade d’Abidjan', date: '2027-01-03', time: '15:30', note: 'Ligue 1 LONACI 2026-2027, 12e journée : affiche, date et heure publiées par Pulse Livescore (page de la Ligue 1 ivoirienne, consultée le 2 janvier 2027) ; absente du programme de Mondialsport du 31 décembre 2026 ; stade non communiqué ; susceptible de modifications.' },
  { home: 'Zoman FC', away: 'ASEC Mimosas', date: '2027-01-03', time: '15:30', venue: 'Complexe sportif de Bingerville', note: J12_NOTE },
  { home: 'AFAD Plateau', away: 'SOL FC', date: '2027-01-04', time: '15:30', venue: 'Complexe sportif de Bingerville', note: J12_NOTE },
  { home: 'CO Korhogo', away: 'OFC Adiaké', date: '2027-01-05', time: '15:30', venue: 'Stade Amadou Gon Coulibaly, Korhogo', note: J12_NOTE },
  { home: 'ES Agboville', away: 'Stella Club', date: '2027-01-05', time: '15:30', venue: 'Complexe sportif de Bingerville', note: J12_NOTE },
]

export const realLigue1UpcomingFixtures: RealLeagueFixture[] = [
  ...LIGUE1_J2_PAIRINGS.map((f) => ({ ...f, matchday: 2 })),
  ...LIGUE1_J3_PAIRINGS.map((f) => ({ ...f, matchday: 3 })),
  ...LIGUE1_J4_PAIRINGS.map((f) => ({ ...f, matchday: 4 })),
  ...LIGUE1_J5_PAIRINGS.map((f) => ({ ...f, matchday: 5 })),
  ...LIGUE1_J8_PAIRINGS.map((f) => ({ ...f, matchday: 8 })),
  ...LIGUE1_J9_PAIRINGS.map((f) => ({ ...f, matchday: 9 })),
  ...LIGUE1_J10_PAIRINGS.map((f) => ({ ...f, matchday: 10 })),
  ...LIGUE1_J11_PAIRINGS.map((f) => ({ ...f, matchday: 11 })),
  ...LIGUE1_J12_PAIRINGS.map((f) => ({ ...f, matchday: 12 })),
  // Report officiel de toutes les rencontres des 6e et 7e journées (communiqué du
  // président de la LFP, Salif Bictogo, relayé par Supersport CI le 5 novembre 2026).
  ...LIGUE1_J6_PAIRINGS.map(({ date: _date, time: _time, ...f }) => ({
    ...f,
    date: undefined as string | undefined,
    time: undefined as string | undefined,
    matchday: 6,
    postponed: true,
    note: `Rencontre reportée : la LFP a reporté toutes les rencontres des 6e et 7e journées de Ligue 1 en raison de la trêve internationale de novembre (communiqué du 5 novembre 2026 relayé par Supersport CI et ami-sportif.com). Initialement prévue ${_date ? `le ${_date.split('-').reverse().join('/')}` : 'entre le 6 et le 8 novembre'}${_time ? ` à ${_time.replace(':', 'h')}` : ''} ; nouvelle date non communiquée.`,
  })),
].map(({ home, away, date, time, venue, postponed, note, matchday }) => ({
  slug: `l1-j${matchday}-${slugify(home)}-${slugify(away)}`,
  competitionId: 'comp-l1',
  matchday,
  homeClub: home,
  awayClub: away,
  date,
  time,
  venue,
  postponed,
  note,
}))

// ---------------------------------------------------------------------------
// Ligue 2 — 1re journée (saison 2026-2027), du dimanche 4 au jeudi 8 octobre
// 2026, après le report du début de saison. Affiches publiées par la presse
// ivoirienne (ami-sportif.com, 2 octobre 2026) ; les autres matchs de la
// journée seront ajoutés dès la publication du programme complet.
// ---------------------------------------------------------------------------
const L2_J1_NOTE = 'Ligue 2 2026-2027, 1re journée (4-8 octobre 2026), programme publié par la presse ivoirienne (ami-sportif.com).'
const LIGUE2_J1: { home: string; away: string; date?: string; time?: string; venue?: string; detail?: string; postponed?: boolean }[] = [
  // Poule A
  // Poule B
]

// 2e journée (9-13 octobre 2026) — programme publié par ami-sportif.com
// (9 octobre 2026) ; les autres affiches seront ajoutées dès leur publication.
const L2_J2_NOTE = 'Ligue 2 2026-2027, 2e journée (9-13 octobre 2026), programme publié par ami-sportif.com (source unique).'
const LIGUE2_J2: typeof LIGUE2_J1 = [
  // Poule A
  // Poule B
]

// 3e journée — seule l'affiche Africa Sports – SC Gagnoa est annoncée à ce jour
// (L'Infodrome, 13 octobre 2026 ; Supersport CI, 16 octobre 2026) ; les autres
// rencontres seront ajoutées dès la publication du programme complet.
const L2_J3_NOTE = 'Ligue 2 2026-2027, 3e journée, affiche annoncée par L’Infodrome et Supersport CI (programme complet non publié), heure à confirmer.'
const LIGUE2_J3: typeof LIGUE2_J1 = [
]
const L2_J5_NOTE = 'Ligue 2 2026-2027, 5e journée, programme publié par ami-sportif.com (30 octobre 2026) ; score non encore publié.'
const LIGUE2_J5: typeof LIGUE2_J1 = [
]
const L2_J6_NOTE = 'Ligue 2 2026-2027, 6e journée (6-18 novembre 2026), programme officiel de la LFP (susceptible de modifications) ; score non encore publié.'
const LIGUE2_J6: typeof LIGUE2_J1 = [
  // Poule A
  // Poule B
]
const L2_J4_NOTE = 'Ligue 2 2026-2027, 4e journée, programme publié par ami-sportif.com (26 octobre 2026) ; score non encore publié.'
const LIGUE2_J4: typeof LIGUE2_J1 = [
]

const L2_J8_NOTE = 'Ligue 2 2026-2027, 8e journée (21-23 novembre 2026), programme officiel de la LFP (susceptible de modifications) ; score non encore publié.'
const LIGUE2_J8: typeof LIGUE2_J1 = [
  // Poule A
  // Poule B
]
const L2_J9_NOTE = 'Ligue 2 2026-2027, 9e journée (27-30 novembre 2026), programme publié par ami-sportif.com (27 novembre 2026) ; score non encore publié.'
const LIGUE2_J9: typeof LIGUE2_J1 = [
  // Poule A
  // Poule B
  { home: 'Atlantis FC', away: 'JAC Zuénoula', postponed: true, venue: 'Stade Charles Konan Banny, Yamoussoukro', detail: 'Poule B. La délégation d’Atlantis FC a été victime d’un grave accident de la route près de Toumodi en se rendant à ce match (deux joueurs, Soumahoro Abdoul Kader et Diabaté Ali, décédés, selon Supersport CI, ami-sportif.com) : match reporté (Mondialsport, 1er décembre 2026).' },
]

const L2_J10_NOTE = 'Ligue 2 2026-2027, 10e journée, affiche annoncée par Supersport CI (« Ligue 2 (10e journée) : Africa Sports – OSA, ce sera chaud bouillant au Champroux », 5 décembre 2026) ; date et heure non communiquées, programme complet non publié.'
const LIGUE2_J10: typeof LIGUE2_J1 = [
  { home: 'RFC Aboisso', away: 'Atlantis FC', postponed: true, detail: 'Poule B. Match reporté (Mondialsport, 2 décembre 2026).' },
]

const L2_J11_NOTE = 'Ligue 2 2026-2027, 11e journée (11-14 décembre 2026), programme publié par ami-sportif.com (11 décembre 2026) ; Atlantis FC – 2 Plateaux FC reporté à une date ultérieure.'
const LIGUE2_J11: typeof LIGUE2_J1 = [
  { home: 'Atlantis FC', away: '2 Plateaux FC', postponed: true, detail: 'Poule B. Match reporté à une date ultérieure (ami-sportif.com, 11 décembre 2026).' },
]

const L2_J12_NOTE = 'Ligue 2 2026-2027, 12e et avant-dernière journée de la phase aller (week-end du 19-20 décembre 2026), affiches annoncées par Supersport CI (« Ligue 2 (12e journée) : Don Koff – Africa : ce sera chaud au pied de la Basilique », 19 décembre 2026) ; heure non communiquée, programme complet non publié.'
const LIGUE2_J12: typeof LIGUE2_J1 = [
  { home: 'Atlantis FC', away: 'Agir FC', postponed: true, detail: 'Poule B. Match reporté (Mondialsport, 16 décembre 2026).' },
]

const L2_J13_NOTE = 'Ligue 2 2026-2027, 13e et dernière journée de la phase aller (26-29 décembre 2026), programme publié par Mondialsport (23 décembre 2026) ; score non encore publié.'
const LIGUE2_J13: typeof LIGUE2_J1 = [
  { home: 'Issia Wazy', away: 'Atlantis FC', postponed: true, venue: 'Stade Charles Konan Banny, Yamoussoukro', detail: 'Poule B. Match reporté.' },
]

export const realLigue2UpcomingFixtures: RealLeagueFixture[] = [
  ...LIGUE2_J1.map((f) => ({ ...f, matchday: 1, base: L2_J1_NOTE })),
  ...LIGUE2_J2.map((f) => ({ ...f, matchday: 2, base: L2_J2_NOTE })),
  ...LIGUE2_J3.map((f) => ({ ...f, matchday: 3, base: L2_J3_NOTE })),
  ...LIGUE2_J4.map((f) => ({ ...f, matchday: 4, base: L2_J4_NOTE })),
  ...LIGUE2_J5.map((f) => ({ ...f, matchday: 5, base: L2_J5_NOTE })),
  ...LIGUE2_J6.map((f) => ({ ...f, matchday: 6, base: L2_J6_NOTE })),
  ...LIGUE2_J8.map((f) => ({ ...f, matchday: 8, base: L2_J8_NOTE })),
  ...LIGUE2_J9.map((f) => ({ ...f, matchday: 9, base: L2_J9_NOTE })),
  ...LIGUE2_J10.map((f) => ({ ...f, matchday: 10, base: L2_J10_NOTE })),
  ...LIGUE2_J11.map((f) => ({ ...f, matchday: 11, base: L2_J11_NOTE })),
  ...LIGUE2_J12.map((f) => ({ ...f, matchday: 12, base: L2_J12_NOTE })),
  ...LIGUE2_J13.map((f) => ({ ...f, matchday: 13, base: L2_J13_NOTE })),
].map(({ home, away, date, time, venue, detail, postponed, matchday, base }) => ({
  postponed,
  slug: `l2-j${matchday}-${slugify(home)}-${slugify(away)}`,
  competitionId: 'comp-l2',
  matchday,
  homeClub: home,
  awayClub: away,
  date,
  time,
  venue,
  note: detail ? `${base} ${detail}` : base,
}))

// Championnat National Amateur (D3) — seul match des neuf premières journées encore à jouer.
const D3_REPORTS: (typeof LIGUE2_J1[number] & { matchday: number; base: string })[] = [
  { home: 'Satellite FC', away: 'ASPEA', date: '2026-12-31', time: '15:00', venue: '', detail: 'Poule B.', matchday: 1, base: 'Division 3 2026-2027, match en retard de la 1re journée, programme publié par Pulse Livescore et LVScore ; stade non communiqué.' },
]
export const realD3UpcomingFixtures: RealLeagueFixture[] = [
  ...D3_REPORTS,
].map(({ home, away, date, time, venue, detail, matchday, base }) => ({
  slug: `d3-j${matchday}-${slugify(home)}-${slugify(away)}`,
  competitionId: 'comp-d3',
  matchday,
  homeClub: home,
  awayClub: away,
  date,
  time,
  venue,
  note: detail ? `${base} ${detail}` : base,
}))

// Conversion des matchs réels au format commun du site (calendrier, résultats,
// classements, Match Center, feuilles de match).
const STADIUM_BY_VENUE: [RegExp, string][] = [
  [/Konan Banny/i, 'st-ckb'], [/Ebimp/i, 'st-ebimpe'], [/Houphou/i, 'st-fhb'],
  [/la Paix/i, 'st-paix-bouake'], [/Gon Coulibaly/i, 'st-agc'], [/Pokou/i, 'st-pokou'],
  [/Champroux/i, 'st-champroux'], [/C[NT]{2}F/i, 'st-cntf-bingerville'], [/Complexe (sportif )?(de )?Bingerville/i, 'st-complexe-bingerville'],
]
function stadiumFromVenue(venue?: string) {
  return venue ? STADIUM_BY_VENUE.find(([re]) => re.test(venue))?.[1] ?? null : null
}

// Feuilles de match officielles (lib/data/matchSheets.ts) : date, heure,
// stade, compositions et officiels des matchs concernés.
for (const [slug, sheet] of Object.entries(OFFICIAL_MATCH_SHEETS)) {
  const m = realLigue1Matches.find((x) => x.slug === slug)
  if (!m) continue
  m.date = sheet.date
  if (sheet.time) m.time = sheet.time
  if (sheet.venue) m.venue = sheet.venue
  const toLineup = (side: OfficialSheetSide): RealLeagueMatchLineup => ({
    startingXI: side.players.filter((p) => p.starter).map((p) => p.name),
    bench: side.players.filter((p) => !p.starter).map((p) => p.name),
    players: side.players,
    coach: side.coach,
  })
  m.lineups = { home: toLineup(sheet.home), away: toLineup(sheet.away) }
  if (sheet.officials) m.referee = { name: sheet.officials.referee, assistants: sheet.officials.assistants, fourthOfficial: sheet.officials.fourthOfficial, commissioner: sheet.officials.commissioner }
  m.sheetSource = sheet.sheetSource
}

// Entraîneurs, arbitres et commissaires inscrits sur ces feuilles : une fiche
// par personne, avec la liste de ses matchs. Aucune autre donnée (licence,
// date de naissance, FIF ID…) n'est ajoutée tant qu'elle n'est pas officielle.
// Variantes d'orthographe d'une même personne d'une feuille à l'autre.
const OFFICIAL_NAME_ALIASES: Record<string, string> = {
  'N’Goh Adou': 'N’Go Adou Hermann', // 1er assistant de Kpan Clement sur ASEC – Stella et CO Korhogo – US Tchologo
}
function upsertPerson<T extends { id: string; slug: string; name: string; bio: string; designations?: OfficialDesignation[] }>(list: T[], rawName: string, make: (name: string, id: string, slug: string) => T, d: OfficialDesignation) {
  const name = OFFICIAL_NAME_ALIASES[rawName] ?? rawName
  let person = list.find((p) => samePersonName(p.name, name))
  if (!person) {
    const slug = slugify(name)
    person = make(name, `${slug}`, slug)
    list.push(person)
  }
  person.designations = [...(person.designations ?? []), d].sort((a, b) => a.date.localeCompare(b.date))
  return person
}
for (const [slug, sheet] of Object.entries(OFFICIAL_MATCH_SHEETS)) {
  const m = realLigue1Matches.find((x) => x.slug === slug)
  if (!m) continue
  const competition = m.competitionId === 'comp-l2' ? 'Ligue 2' : 'Ligue 1 LONACI'
  const base = { matchId: slug, label: `${m.homeClub} – ${m.awayClub} (${competition}, ${m.matchday}e journée)`, date: m.date, competition }
  for (const [side, clubName] of [['home', m.homeClub], ['away', m.awayClub]] as const) {
    const coach = sheet[side].coach
    const club = getClubByName(clubName)
    if (!coach || !club) continue
    const c = upsertPerson(coaches, coach, (name, id, s) => ({ id: `coach-${id}`, slug: s, name, clubId: club.id, nationalTeamId: null, bio: `Entraîneur de ${club.name}, inscrit sur les feuilles de match officielles de la LFP (saison 2026-2027).` }), { ...base, role: `Entraîneur, ${club.name}` })
    c.clubId = club.id
  }
  const o = sheet.officials
  if (!o) continue
  const refereeBio = 'Officiel désigné en championnat professionnel ivoirien (feuilles de match officielles de la LFP, saison 2026-2027).'
  const makeRef = (name: string, id: string, s: string): Referee => ({ id: `ref-${id}`, slug: s, name, matchesOfficiated: 0, bio: refereeBio })
  upsertPerson(referees, o.referee, makeRef, { ...base, role: 'Arbitre central' })
  o.assistants.forEach((a, i) => upsertPerson(referees, a, makeRef, { ...base, role: i === 0 ? '1er arbitre assistant' : '2e arbitre assistant' }))
  if (o.fourthOfficial) upsertPerson(referees, o.fourthOfficial, makeRef, { ...base, role: '4e officiel' })
  if (o.commissioner) upsertPerson(officials, o.commissioner, (name, id, s) => ({ id: `off-${id}`, slug: s, name, role: 'Commissaire au match' as const, clubId: null, bio: 'Commissaire au match désigné par la LFP (feuilles de match officielles, saison 2026-2027).' }), { ...base, role: 'Commissaire au match' })
}
for (const r of referees) r.matchesOfficiated = r.designations?.length ?? r.matchesOfficiated

for (const m of realLigue1Matches) {
  const home = getClubByName(m.homeClub)
  const away = getClubByName(m.awayClub)
  if (!home || !away) continue
  matches.push({
    id: m.slug,
    competitionId: m.competitionId,
    matchday: m.matchday,
    homeClubId: home.id,
    awayClubId: away.id,
    stadiumId: stadiumFromVenue(m.venue),
    venue: m.venue,
    date: `${m.date}T${m.time ?? '12:00'}:00Z`,
    timeConfirmed: Boolean(m.time),
    status: 'Terminé',
    homeScore: m.homeScore,
    awayScore: m.awayScore,
    events: m.events.map((e) => ({ minute: e.minute, type: e.type, team: e.team, detail: e.player })),
    refereeId: null,
    refereeName: m.referee?.name,
    officials: m.referee ? { referee: m.referee.name, assistants: m.referee.assistants, fourthOfficial: m.referee.fourthOfficial, commissioner: m.referee.commissioner } : undefined,
    officialLineups: m.lineups?.home.players && m.lineups.away.players ? { home: { players: m.lineups.home.players, coach: m.lineups.home.coach }, away: { players: m.lineups.away.players, coach: m.lineups.away.coach } } : undefined,
    sheetSource: m.sheetSource,
    delegateId: null,
    attendance: m.attendance,
    detailHref: m.competitionId === 'comp-l1' ? `/competitions/ligue-1/matchs/${m.slug}` : undefined,
    scoreConfirmed: m.scoreConfirmed,
    source: m.source,
  })
}

const lastPlayedDate = realLigue1Matches.reduce((max, m) => (m.date > max ? m.date : max), '2026-01-01')
for (const f of [...realLigue1UpcomingFixtures, ...realLigue2UpcomingFixtures, ...realD3UpcomingFixtures]) {
  const home = getClubByName(f.homeClub)
  const away = getClubByName(f.awayClub)
  if (!home || !away) continue
  matches.push({
    id: f.slug,
    competitionId: f.competitionId,
    matchday: f.matchday,
    homeClubId: home.id,
    awayClubId: away.id,
    stadiumId: stadiumFromVenue(f.venue),
    venue: f.venue,
    // Date inconnue : valeur de tri seulement (après la dernière journée jouée), jamais affichée.
    date: f.date ? `${f.date}T${f.time ?? '12:00'}:00Z` : `${lastPlayedDate}T23:59:00Z`,
    dateConfirmed: Boolean(f.date),
    timeConfirmed: Boolean(f.time),
    status: f.postponed ? 'Reporté' : 'À venir',
    homeScore: null,
    awayScore: null,
    events: [],
    refereeId: null,
    delegateId: null,
    source: f.note ?? (f.date
      ? 'Affiche officielle de la 2e journée de Ligue 1 LONACI 2026-2027 (FIF) ; date et heure annoncées par la presse ivoirienne (ami-sportif.com).'
      : 'Affiche officielle de la 2e journée de Ligue 1 LONACI 2026-2027 (FIF), jouée entre le 4 et le 7 octobre 2026 ; date exacte à confirmer.'),
  })
}

// ---------------------------------------------------------------------------
// Statistiques des joueurs — recalculées à partir de tous les matchs joués :
// résultats réels ajoutés au fil des journées (mode automatique) et feuilles
// de match publiées depuis l'administration (mode manuel). Un joueur est
// compté comme ayant joué s'il est titulaire, entre en jeu, marque, fait une
// passe décisive ou reçoit un carton. Les noms sont rapprochés des effectifs
// enregistrés (ordre des noms indifférent) ; un joueur cité dans un match mais
// absent des effectifs reçoit une fiche créée automatiquement, sans aucune
// donnée inventée (poste, âge et profil à compléter dans l'administration).
// Appelé ici puis après chaque application des données du back-office.
// ---------------------------------------------------------------------------
type StatLine = { matches: number; minutes: number; goals: number; assists: number; yellow: number; red: number }
const emptyStatLine = (): StatLine => ({ matches: 0, minutes: 0, goals: 0, assists: 0, yellow: 0, red: 0 })

function nameTokens(name: string) {
  return normalizePersonName(name).replace(/[^a-z0-9' -]/g, ' ').split(/[\s-]+/).filter(Boolean)
}

/** Même personne si les noms ont les mêmes mots (dans n'importe quel ordre),
 *  ou si l'un contient au moins deux mots et tous figurent dans l'autre. */
export function samePersonName(a: string, b: string) {
  const ta = new Set(nameTokens(a))
  const tb = new Set(nameTokens(b))
  if (!ta.size || !tb.size) return false
  const [small, large] = ta.size <= tb.size ? [ta, tb] : [tb, ta]
  if (small.size < 2 && small.size !== large.size) return false
  return [...small].every((t) => large.has(t))
}

/** Écart d'au plus une lettre (faute de frappe sur une feuille de match). */
function withinOneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0, j = 0, edits = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue }
    if (++edits > 1) return false
    if (a.length > b.length) i++
    else if (b.length > a.length) j++
    else { i++; j++ }
  }
  return edits + (a.length - i) + (b.length - j) <= 1
}

/** Rapprochement tolérant des noms d'une feuille de match avec une fiche
 *  existante du même club : chaque mot du nom le plus court doit correspondre à
 *  un mot distinct de l'autre (identique, initiale, préfixe ≥ 4 lettres ou une
 *  lettre d'écart), avec au moins un mot identique de 3 lettres ou plus. */
export function closePersonName(a: string, b: string) {
  const ta = nameTokens(a)
  const tb = nameTokens(b)
  const [small, large] = ta.length <= tb.length ? [ta, tb] : [tb, ta]
  if (small.length < 2) return false
  const used = new Set<number>()
  let exact = false
  for (const t of small) {
    const idx = large.findIndex((u, k) => !used.has(k) && (
      u === t
      || (t.length === 1 && u.startsWith(t)) || (u.length === 1 && t.startsWith(u))
      || (Math.min(t.length, u.length) >= 4 && (u.startsWith(t) || t.startsWith(u)))
      || (Math.min(t.length, u.length) >= 5 && withinOneEdit(t, u))
    ))
    if (idx < 0) return false
    if (large[idx] === t && t.length >= 3) exact = true
    used.add(idx)
  }
  return exact
}

const COMPETITION_STAT_LABEL: Record<string, string> = { 'comp-l1': 'Ligue 1 LONACI', 'comp-l2': 'Ligue 2' }

/** Matchs auxquels une feuille de match publiée s'applique (type minimal). */
interface SheetLike {
  lineups?: { home: { id: string; name: string; starter: boolean }[]; away: { id: string; name: string; starter: boolean }[] }
  substitutions?: { minute: number; team: 'home' | 'away'; outId: string; outName: string; inId: string; inName: string }[]
  goals: { minute: number; team: 'home' | 'away'; playerId: string; playerName: string; penalty?: boolean }[]
  cards: { minute: number; team: 'home' | 'away'; playerId: string; playerName: string; type: 'yellow' | 'red' }[]
}

export function recomputeMatchStats(sheets: Record<string, SheetLike> = {}) {
  // Fiches automatiques recréées à chaque calcul.
  for (let i = players.length - 1; i >= 0; i--) if (players[i].autoProfile) players.splice(i, 1)
  const byId = new Map(players.map((p) => [p.id, p]))
  const usedSlugs = new Set(players.map((p) => p.slug))

  function resolve(clubId: string, name: string | undefined, id?: string, hint?: { number?: number; goalkeeper?: boolean }): Player | undefined {
    const direct = id ? byId.get(id) : undefined
    if (direct) return direct
    const clean = name?.trim()
    if (!clean) return undefined
    const same = players.filter((p) => p.clubId === clubId && samePersonName(p.name, clean))
    // Plusieurs fiches compatibles (ex. « Doumbia Mory » et « Doumbia Mory Ismael ») : le numéro départage.
    const found = (hint?.number !== undefined ? same.find((p) => p.squadNumber === hint.number) : undefined) ?? same[0]
    if (found) return found
    // Orthographe proche (fautes de frappe des feuilles) : seulement si un seul joueur correspond.
    const close = players.filter((p) => p.clubId === clubId && closePersonName(p.name, clean))
    if (close.length === 1) return close[0]
    // Même numéro dans le même club et au moins un mot du nom en commun.
    if (hint?.number !== undefined) {
      const words = new Set(nameTokens(clean).filter((w) => w.length >= 3))
      const byNumber = players.filter((p) => p.clubId === clubId && p.squadNumber === hint.number && nameTokens(p.name).some((w) => words.has(w)))
      if (byNumber.length === 1) return byNumber[0]
    }
    const club = getClubById(clubId)
    if (!club) return undefined
    const base = buildPlayerRecord({ id: `auto-${club.id}-${slugify(clean)}`, name: clean, clubId: club.id, position: hint?.goalkeeper ? 'Gardien' : 'Milieu', squadNumber: hint?.number })
    let slug = `${slugify(clean)}-${club.slug}`
    for (let n = 2; usedSlugs.has(slug); n++) slug = `${slugify(clean)}-${club.slug}-${n}`
    usedSlugs.add(slug)
    const created: Player = { ...base, slug, positionDetail: hint?.goalkeeper ? 'Gardien de but' : 'Poste à confirmer', licenseStatus: 'En attente', realRoster: false, autoProfile: true }
    players.push(created)
    byId.set(created.id, created)
    return created
  }

  const lines = new Map<string, Map<string, StatLine>>() // joueur → compétition → stats
  const line = (playerId: string, competitionId: string) => {
    let perComp = lines.get(playerId)
    if (!perComp) { perComp = new Map(); lines.set(playerId, perComp) }
    let l = perComp.get(competitionId)
    if (!l) { l = emptyStatLine(); perComp.set(competitionId, l) }
    return l
  }
  const realBySlug = new Map(realLigue1Matches.map((m) => [m.slug, m]))

  for (const m of matches) {
    if (m.status !== 'Terminé') continue
    const clubOf = (side: 'home' | 'away') => (side === 'home' ? m.homeClubId : m.awayClubId)
    // joueur → minutes jouées (null si inconnues), par équipe
    const appeared = new Map<string, number | null>()
    const appear = (p: Player | undefined, minutes: number | null) => {
      if (!p) return
      if (!appeared.has(p.id) || (appeared.get(p.id) === null && minutes !== null)) appeared.set(p.id, minutes)
    }
    const sheet = sheets[m.id]
    const real = realBySlug.get(m.id)
    const events: MatchEvent[] = []

    if (sheet) {
      const subs = sheet.substitutions ?? []
      for (const side of ['home', 'away'] as const) {
        for (const entry of sheet.lineups?.[side] ?? []) {
          const out = subs.find((s) => s.team === side && s.outId === entry.id)
          const came = subs.find((s) => s.team === side && s.inId === entry.id)
          if (!entry.starter && !came) continue
          appear(resolve(clubOf(side), entry.name, entry.id), entry.starter ? (out ? out.minute : 90) : Math.max(0, 90 - (came?.minute ?? 90)))
        }
      }
      for (const g of sheet.goals) {
        const p = resolve(clubOf(g.team), g.playerName, g.playerId)
        appear(p, null)
        if (p) line(p.id, m.competitionId).goals++
        events.push({ minute: g.minute, type: 'goal', team: g.team, ...(p ? { playerId: p.id } : { detail: g.playerName }), ...(g.penalty ? { penalty: true } : {}) })
      }
      for (const c of sheet.cards) {
        const p = resolve(clubOf(c.team), c.playerName, c.playerId)
        appear(p, null)
        if (p) line(p.id, m.competitionId)[c.type === 'red' ? 'red' : 'yellow']++
        events.push({ minute: c.minute, type: c.type, team: c.team, ...(p ? { playerId: p.id } : { detail: c.playerName }) })
      }
      for (const s of subs) events.push({ minute: s.minute, type: 'sub', team: s.team, detail: `${s.inName} ↔ ${s.outName}` })
    } else if (real) {
      const subs = real.substitutions ?? []
      for (const side of ['home', 'away'] as const) {
        const clubId = clubOf(side)
        const lineup = real.lineups?.[side]
        if (lineup?.players) {
          // Feuille de match officielle : les titulaires ont joué (minutes non
          // communiquées) ; les remplaçants sont inscrits à l'effectif sans
          // être comptés comme ayant joué.
          for (const entry of lineup.players) {
            const p = resolve(clubId, entry.name, undefined, { number: entry.number, goalkeeper: entry.goalkeeper })
            if (entry.starter) appear(p, null)
          }
        } else {
          for (const name of lineup?.startingXI ?? []) {
            const out = subs.find((s) => s.team === side && s.playerOut && samePersonName(s.playerOut, name))
            appear(resolve(clubId, name), out ? (out.minute ?? null) : 90)
          }
        }
        for (const s of subs.filter((x) => x.team === side)) appear(resolve(clubId, s.playerIn), s.minute !== undefined ? 90 - s.minute : null)
      }
      for (const e of real.events) {
        const clubId = clubOf(e.team)
        // « (sur penalty) » précise le but, pas le nom du joueur.
        const p = resolve(clubId, e.player?.replace(/\s*\(sur penalty\)\s*/i, '').trim() || undefined)
        const assister = resolve(clubId, e.assist)
        appear(p, null)
        appear(assister, null)
        if (p) {
          const l = line(p.id, m.competitionId)
          if (e.type === 'goal') l.goals++
          if (e.type === 'yellow') l.yellow++
          if (e.type === 'red') l.red++
        }
        if (assister) line(assister.id, m.competitionId).assists++
        events.push({ minute: e.minute, type: e.type, team: e.team, ...(p ? { playerId: p.id, ...(/\(sur penalty\)/i.test(e.player ?? '') ? { penalty: true } : {}) } : e.player ? { detail: e.player } : {}) })
      }
    } else {
      // Match saisi sans feuille (back-office) : faits de match déjà présents.
      for (const e of m.events) {
        const p = resolve(clubOf(e.team), e.type === 'sub' ? undefined : e.detail, e.playerId)
        if (p && e.type !== 'sub') {
          appear(p, null)
          const l = line(p.id, m.competitionId)
          if (e.type === 'goal') l.goals++
          if (e.type === 'yellow') l.yellow++
          if (e.type === 'red') l.red++
        }
        events.push(p && e.type !== 'sub' ? { ...e, playerId: p.id, detail: undefined } : e)
      }
    }

    m.events = events.sort((a, b) => (a.minute ?? 0) - (b.minute ?? 0))
    for (const [playerId, minutes] of appeared) {
      const l = line(playerId, m.competitionId)
      l.matches++
      if (minutes !== null) l.minutes += minutes
    }
  }

  for (const p of players) {
    const perComp = lines.get(p.id) ?? new Map<string, StatLine>()
    const club = getClubById(p.clubId)
    for (const compId of ['comp-l1', 'comp-l2']) {
      if (club?.competitionIds.includes(compId) && !perComp.has(compId)) perComp.set(compId, emptyStatLine())
    }
    const total = emptyStatLine()
    for (const l of perComp.values()) for (const k of Object.keys(total) as (keyof StatLine)[]) total[k] += l[k]
    p.stats = total
    p.seasonStats = [...perComp.entries()].map(([compId, l]) => ({
      season: '2026-2027',
      competition: COMPETITION_STAT_LABEL[compId] ?? competitions.find((c) => c.id === compId)?.name ?? compId,
      matches: l.matches, goals: l.goals, assists: l.assists, avgRating: 0,
    }))
  }
}
recomputeMatchStats()

// ---------------------------------------------------------------------------
// International fixtures (national teams) — upcoming only, no fabricated
// results for real opponent federations.
// ---------------------------------------------------------------------------
export interface InternationalFixture {
  id: string
  teamId: string
  opponent: string
  competition: string
  date: string
  /** Stade référencé sur le site (sinon `venue`). */
  stadiumId?: string
  /** Lieu en toutes lettres lorsque le stade n'est pas référencé (matchs à l'extérieur). */
  venue?: string
  /** false tant que l'heure du coup d'envoi n'est pas officielle. */
  timeConfirmed?: boolean
  home: boolean
  source?: string
  /** Score final (côté Côte d'Ivoire / adversaire) et buteurs, une fois le match joué. */
  result?: { civ: number; opp: number; scorers?: string; confirmed?: boolean }
}

// Calendrier réel des autres sélections (les Éléphants ont elephantsFixtures),
// ajouté uniquement lorsque date et adversaire sont confirmés par la presse.
export const internationalFixtures: InternationalFixture[] = [
  // Éléphants U23 — éliminatoires CAN U23 2027 (qualificative pour les JO 2028), 2e tour face au Kenya,
  // vainqueur de la Tanzanie au 1er tour. Sources : convocation du Kenya relayée par la presse kényane,
  // BetExplorer, L'Infodrome (fenêtre du 9 au 17 novembre 2026), Africa Soccer (stage des U23 ivoiriens).
  { id: 'ntu23-kenya-aller', teamId: 'nt-u23', opponent: 'Kenya', competition: 'Éliminatoires CAN U23 2027, 2e tour (aller)', date: '2026-11-11T13:00:00Z', venue: 'Nyayo National Stadium, Nairobi', timeConfirmed: true, home: false, source: 'Date et heure selon la convocation du Kenya (15 h heure de Nairobi). Défaite 2-1 rapportée par Foot Africa, Koaci, Bénin Web TV, Flashscore et la presse kényane (Standard, Citizen) : Henry Omollo ouvre le score pour le Kenya, égalisation ivoirienne d’Oumar Konaté, but de la victoire d’Andreas Odhiambo à la 83e ; capitaine Christ Tapé expulsé.', result: { civ: 1, opp: 2, scorers: 'Oumar Konaté', confirmed: true } },
  { id: 'ntu23-kenya-retour', teamId: 'nt-u23', opponent: 'Kenya', competition: 'Éliminatoires CAN U23 2027, 2e tour (retour)', date: '2026-11-17T19:00:00Z', stadiumId: 'st-fhb', timeConfirmed: true, home: true, source: 'Retour le mardi 17 novembre 2026 à 19 h GMT au stade Félix Houphouët-Boigny (Foot Africa, Bénin Web TV). Victoire 2-0 et qualification pour le dernier tour publiées par ami-sportif.com et nouvelle-afrique.net (18 novembre 2026) ; buteurs cités : Souleymane Fofana (16e) et Oumar Konaté (70e).', result: { civ: 2, opp: 0, scorers: 'Souleymane Fofana (16e), Oumar Konaté (70e)', confirmed: true } },
  // Éléphants U20 — tournoi UFOA-B U20 2026 à Yamoussoukro, qualificatif pour la CAN U20 2027 (non qualifiés).
  // Sources : ami-sportif.com, DailySports, Foot Africa, L'Infodrome, Sport-Ivoire, RSSSF.
  { id: 'ntu20-benin-groupe', teamId: 'nt-u20', opponent: 'Bénin', competition: 'Tournoi UFOA-B U20 2026, groupe A', date: '2026-07-26T16:00:00Z', stadiumId: 'st-ckb', timeConfirmed: false, home: true, source: 'Foot Africa, DailySports, RSSSF : victoire 5-0 en ouverture, le dimanche du lancement du tournoi (26 juillet 2026) ; heure non communiquée.', result: { civ: 5, opp: 0, scorers: 'Elove Koutouan (2), Saehet Roma, Prince Zagadou, Namory Keïta', confirmed: true } },
  { id: 'ntu20-niger-groupe', teamId: 'nt-u20', opponent: 'Niger', competition: 'Tournoi UFOA-B U20 2026, groupe A', date: '2026-08-01T16:00:00Z', venue: 'Stade du Lycée scientifique, Yamoussoukro', timeConfirmed: false, home: true, source: 'ami-sportif.com (programme), DailySports et RSSSF (score) ; la Côte d’Ivoire termine 1re du groupe A avec 6 points après un 5-0 contre le Bénin.', result: { civ: 2, opp: 0, scorers: 'Laurent Adjé (56e), Namory Keïta (90+5e)', confirmed: true } },
  { id: 'ntu20-nigeria-demi', teamId: 'nt-u20', opponent: 'Nigeria', competition: 'Tournoi UFOA-B U20 2026, demi-finale', date: '2026-08-05T16:00:00Z', venue: 'Yamoussoukro', timeConfirmed: false, home: true, source: 'L’Infodrome, Sport-Ivoire : 2-2 après prolongation, élimination aux tirs au but (3-4) ; les Éléphanteaux manquent la CAN U20 2027.', result: { civ: 2, opp: 2, scorers: 'Namory Keïta (17e) ; défaite aux tirs au but 3-4', confirmed: true } },
  { id: 'ntu20-niger-3e-place', teamId: 'nt-u20', opponent: 'Niger', competition: 'Tournoi UFOA-B U20 2026, match pour la 3e place', date: '2026-08-09T16:00:00Z', venue: 'Yamoussoukro', timeConfirmed: false, home: true, source: 'ACO News, Sport-Ivoire : 0-0, défaite aux tirs au but (3-4).', result: { civ: 0, opp: 0, scorers: 'Défaite aux tirs au but 3-4', confirmed: true } },
  // Éléphants U17 — tournoi UFOA-B U17 2026 à Ouagadougou, qualificatif pour la CAN U17 2027 (qualifiés).
  // Sources : Supersport CI, ami-sportif.com, Foot Africa, DailySports, Africa Top Sports.
  // Éléphants U17 — Coupe du monde U17 2026 au Qatar (19 novembre - 13 décembre 2026), groupe E
  // avec l'Ouzbékistan, l'Italie et la Jamaïque (tirage relayé par Kun.uz et Foot Africa).
  { id: 'ntu17-mondial-ouzbekistan', teamId: 'nt-u17', opponent: 'Ouzbékistan', competition: 'Coupe du monde U17 2026, groupe E', date: '2026-11-20T16:00:00Z', venue: 'Aspire Zone, Doha (Qatar)', timeConfirmed: false, home: false, source: 'Date et heure selon Foot Africa (avant-match ; une autre source annonçait le 19 novembre). Victoire 2-1 : Afrik-Foot, ESPN et Fox Sports.', result: { civ: 2, opp: 1, confirmed: true } },
  { id: 'ntu17-mondial-italie', teamId: 'nt-u17', opponent: 'Italie', competition: 'Coupe du monde U17 2026, groupe E', date: '2026-11-23T16:00:00Z', venue: 'Doha (Qatar)', timeConfirmed: false, home: false, source: 'Défaite 2-1 (ami-sportif.com, Afrik-Foot) lors de la 2e journée ; date déduite du calendrier du groupe (entre le 20 et le 26 novembre), heure non communiquée.', result: { civ: 1, opp: 2, confirmed: true } },
  { id: 'ntu17-mondial-jamaique', teamId: 'nt-u17', opponent: 'Jamaïque', competition: 'Coupe du monde U17 2026, groupe E', date: '2026-11-26T16:00:00Z', venue: 'Doha (Qatar)', timeConfirmed: false, home: true, source: 'Victoire 3-1 le jeudi 26 novembre (ami-sportif.com, Afrik-Foot) : doublé de Drebo Christ Koudougnon et but d’Abdoul Doumbia Rahmane ; 2e place du groupe E et qualification pour les 16es de finale. Heure non communiquée.', result: { civ: 3, opp: 1, scorers: 'Drebo Christ Koudougnon (2), Abdoul Doumbia Rahmane', confirmed: true } },
  { id: 'ntu17-mondial-irlande-16e', teamId: 'nt-u17', opponent: 'Irlande', competition: 'Coupe du monde U17 2026, 16es de finale', date: '2026-11-30T14:30:00Z', venue: 'Doha (Qatar)', timeConfirmed: true, home: false, source: 'Tirage des 16es de finale (ami-sportif.com, Sport-Ivoire, Africa Top Sports) ; lundi 30 novembre à 14 h 30 GMT selon Afrik-Foot. Nul 0-0 et élimination aux tirs au but (2-4) rapportés par Supersport CI et ami-sportif.com, malgré la domination ivoirienne.', result: { civ: 0, opp: 0, scorers: 'Défaite aux tirs au but 2-4, élimination en 16es de finale', confirmed: true } },
  { id: 'ntu17-niger-groupe', teamId: 'nt-u17', opponent: 'Niger', competition: 'Tournoi UFOA-B U17 2026, groupe B', date: '2026-10-11T16:00:00Z', venue: 'Stade du 4-Août, Ouagadougou', timeConfirmed: true, home: false, source: 'Foot Africa (programme à 16 h GMT et compte rendu) : nul 1-1 en ouverture, la Côte d’Ivoire revenant au score ; date déduite (dimanche d’ouverture du tournoi, du 10 au 23 octobre 2026).', result: { civ: 1, opp: 1, scorers: 'Komi Christ', confirmed: true } },
  { id: 'ntu17-nigeria-groupe', teamId: 'nt-u17', opponent: 'Nigeria', competition: 'Tournoi UFOA-B U17 2026, groupe B', date: '2026-10-17T16:00:00Z', venue: 'Ouagadougou', timeConfirmed: false, home: false, source: 'Supersport CI et Mondialsport : nul 1-1, 2e place du groupe B derrière le Niger (après un 1-1 contre le Niger en ouverture).', result: { civ: 1, opp: 1, confirmed: true } },
  { id: 'ntu17-ghana-demi', teamId: 'nt-u17', opponent: 'Ghana', competition: 'Tournoi UFOA-B U17 2026, demi-finale', date: '2026-10-20T16:00:00Z', venue: 'Ouagadougou', timeConfirmed: true, home: false, source: 'Supersport CI (horaire), DailySports, Abidjan.net, Afrikmag : victoire 1-0 synonyme de qualification pour la CAN U17 2027 au Maroc (buteur cité Bamba, prénom variable selon les sources).', result: { civ: 1, opp: 0, scorers: 'Bamba (76e)', confirmed: true } },
  { id: 'ntu17-niger-finale', teamId: 'nt-u17', opponent: 'Niger', competition: 'Tournoi UFOA-B U17 2026, finale', date: '2026-10-23T19:30:00Z', venue: 'Stade du 4-Août, Ouagadougou', timeConfirmed: true, home: false, source: 'ami-sportif.com, Foot Africa, Africa Top Sports, 7info : 2-2, défaite aux tirs au but (1-3) ; troisième qualification consécutive pour la CAN U17.', result: { civ: 2, opp: 2, scorers: 'Yeboua Kouabenan (22e), Komi Christ ; défaite aux tirs au but 1-3', confirmed: true } },
  // Éléphantes U17 — Coupe UFOA-B U17 filles 2026 à Yamoussoukro (poule unique de 6 après le retrait du Bénin ;
  // Nigeria vainqueur, Côte d'Ivoire 4e). Sources : SOSPORTS, Burkina24, Afrik.com, Mousso News.
  { id: 'ntfu17-togo-ufoab', teamId: 'nt-elephantes-u17', opponent: 'Togo', competition: 'Coupe UFOA-B U17 filles 2026, poule unique (match d’ouverture)', date: '2026-09-15T15:00:00Z', stadiumId: 'st-ckb', timeConfirmed: true, home: true, source: 'SOSPORTS, fédération togolaise : victoire 3-2, but décisif dans le temps additionnel.', result: { civ: 3, opp: 2, confirmed: true } },
  { id: 'ntfu17-burkina-ufoab', teamId: 'nt-elephantes-u17', opponent: 'Burkina Faso', competition: 'Coupe UFOA-B U17 filles 2026, poule unique', date: '2026-09-18T16:00:00Z', stadiumId: 'st-ckb', timeConfirmed: false, home: true, source: 'Burkina24, Africa Top Sports : défaite 1-0 (but de Fatim Alice Ouattara, 16e). Classement final : Nigeria, Ghana, Burkina Faso, Côte d’Ivoire 4e, Togo, Niger.', result: { civ: 0, opp: 1, confirmed: true } },
  // Éléphantes U20 — éliminatoires Coupe du monde féminine U20 2026, dernier tour face au Bénin (éliminées).
  // Sources : ami-sportif.com, Supersport CI, DailySports, foot.tg.
  { id: 'ntfu20-benin-aller', teamId: 'nt-elephantes-u20', opponent: 'Bénin', competition: 'Éliminatoires Coupe du monde féminine U20 2026, dernier tour (aller)', date: '2026-05-02T17:00:00Z', stadiumId: 'st-ebimpe', timeConfirmed: true, home: true, source: 'ami-sportif.com, Supersport CI, Panafrica Football.', result: { civ: 1, opp: 1, scorers: 'N’Guessan Nadège (29e)', confirmed: true } },
  { id: 'ntfu20-benin-retour', teamId: 'nt-elephantes-u20', opponent: 'Bénin', competition: 'Éliminatoires Coupe du monde féminine U20 2026, dernier tour (retour)', date: '2026-05-10T15:00:00Z', venue: 'Stade de Kégué, Lomé', timeConfirmed: true, home: false, source: 'ami-sportif.com, DailySports, foot.tg : défaite 4-1, le Bénin se qualifie pour le Mondial en Pologne.', result: { civ: 1, opp: 4, scorers: 'Grâce N’Dri (52e)', confirmed: true } },
  // Éléphantes U17 — éliminatoires Coupe du monde féminine U17 2026, 1er tour face à la Sierra Leone (éliminées).
  // Sources : ami-sportif.com (programme), Supersport CI (retour). Score de l'aller (match nul) non retrouvé.
  { id: 'ntfu17-sierra-leone-retour', teamId: 'nt-elephantes-u17', opponent: 'Sierra Leone', competition: 'Éliminatoires Coupe du monde féminine U17 2026, 1er tour (retour)', date: '2026-04-17T16:00:00Z', stadiumId: 'st-ckb', timeConfirmed: false, home: true, source: 'Supersport CI : ouverture du score d’Allison Kouamé, puis but de la victoire sierra-léonaise dans les arrêts de jeu ; l’aller, à Yamoussoukro le 11 avril, s’était soldé par un nul.', result: { civ: 1, opp: 2, scorers: 'Allison Kouamé', confirmed: true } },
  // Éliminatoires JO 2028 (football féminin, zone CAF) — 2e tour face à la RD Congo.
  // Sources : radiookapi.net, allafrica.com, sport-ivoire.ci, ami-sportif.com (octobre 2026).
  { id: 'ntf-elephantes-senegal-amical-1', teamId: 'nt-elephantes', opponent: 'Sénégal', competition: 'Match amical (1re de trois confrontations)', date: '2026-11-27T19:00:00Z', stadiumId: 'st-ebimpe', timeConfirmed: false, home: true, source: 'Supersport CI (« Les Éléphants Dames réussissent leur entrée face au Sénégal (4-1) ») : vendredi 27 novembre 2026 à Ebimpé, première d’une série de trois rencontres amicales ; Sénégal : Nguénar Ndiaye. Score confirmé par dsports.sn ; heure non communiquée.', result: { civ: 4, opp: 1, scorers: 'Habibou Ouédraogo (6e), N’Sira Ouédraogo (51e, 81e), Ami Diallo (90+4e)', confirmed: true } },
  { id: 'ntf-elephantes-senegal-amical-2', teamId: 'nt-elephantes', opponent: 'Sénégal', competition: 'Match amical (2e de trois confrontations)', date: '2026-12-01T19:00:00Z', stadiumId: 'st-ebimpe', timeConfirmed: false, home: true, source: 'ami-sportif.com (« Côte d’Ivoire – Sénégal : les Éléphantes s’imposent encore grâce à Yapo Katchi », 2 décembre 2026) : victoire 1-0 le mardi 1er décembre à Ebimpé, but tardif de Yapo Katchi sur une action de Safi N’Sira Ouédraogo. Score confirmé par Supersport CI (« Amical : Les Éléphants Dames terminent en beauté ») ; heure non communiquée.', result: { civ: 1, opp: 0, scorers: 'Yapo Katchi (fin de match)', confirmed: true } },
  { id: 'ntf-elephantes-senegal-amical-3', teamId: 'nt-elephantes', opponent: 'Sénégal', competition: 'Match amical (3e de trois confrontations)', date: '2026-12-04T19:00:00Z', stadiumId: 'st-ebimpe', timeConfirmed: false, home: true, source: 'Supersport CI (« Amical : Les Éléphants Dames terminent en beauté ») : victoire 3-0 à Ebimpé, le vendredi 4 décembre selon dsports.sn, ami-sportif.com et Foot Mercato (Supersport CI écrit « jeudi ») ; but contre son camp de Diakité Ndeye (13e), Ouédraogo Habibou (27e), Yapo Aboa (32e). Bilan de la série : 3 victoires, 8 buts marqués, 1 encaissé, avant le 3e tour des éliminatoires des JO 2028 face au Cameroun. Score confirmé par dsports.sn ; heure non communiquée.', result: { civ: 3, opp: 0, scorers: 'Diakité Ndeye (c.s.c., 13e), Ouédraogo Habibou (27e), Yapo Aboa (32e)', confirmed: true } },
  { id: 'ntf-elephantes-rdc-aller', teamId: 'nt-elephantes', opponent: 'RD Congo', competition: 'Éliminatoires JO 2028, 2e tour (aller)', date: '2026-10-09T13:30:00Z', venue: 'Stade TP Mazembe, Lubumbashi', timeConfirmed: true, home: false, source: 'Radio Okapi, Foot Africa, Supersport CI, Sport-Ivoire, Africa Top Sports (9 octobre 2026)', result: { civ: 4, opp: 1, scorers: 'Grâce Sery (3e, 20e), Estelle Gnaly (49e), Karidja Fofana (53e) ; RD Congo : Anastasia Soulac (16e)' } },
  { id: 'ntf-elephantes-rdc-retour', teamId: 'nt-elephantes', opponent: 'RD Congo', competition: 'Éliminatoires JO 2028, 2e tour (retour)', date: '2026-10-13T19:00:00Z', stadiumId: 'st-fhb', timeConfirmed: true, home: true, source: 'Supersport CI, Foot Africa et DailySports (13 octobre 2026). Prochain tour : Cameroun, fenêtre FIFA du 23 février au 6 mars 2027.', result: { civ: 3, opp: 0, scorers: 'Safi Ouédraogo (18e), Nadja Meité (24e, sur penalty), 3e but dans le temps additionnel (Karidja Fofana selon Supersport CI, Grâce Séry selon Foot Africa), qualification pour le 3e tour (7-1 sur l’ensemble des deux matchs)' } },
]

// ---------------------------------------------------------------------------
// Éléphants (équipe A masculine) — sélection et calendrier réels, non générés.
// Contenu figé à la date indiquée (communiqué FIF, relayé par la presse
// ivoirienne et internationale) ; à actualiser après chaque fenêtre FIFA.
// Sources : mondialsport.ci, connectionivoirienne.net, koaci.com,
// footmercato.net, abidjan.net, africatopsports.com, ami-sportif.com,
// foot-africa.com, pulse.ci — 16 au 20 septembre 2026.
// ---------------------------------------------------------------------------
export interface ElephantsCompetitionStats {
  competition: string
  matches: number
  goals: number
  assists: number
}

export interface ElephantsStats {
  club: { championship: ElephantsCompetitionStats; cup: ElephantsCompetitionStats }
  national: { caps: number; goals: number; assists: number }
}

export interface RealCallUp {
  slug: string
  name: string
  club: string
  country: string
  position: 'Gardien' | 'Défenseur' | 'Milieu' | 'Attaquant'
  note?: string
  birthdate: string
  photoUrl?: string
  currentAbilityStars: number
  potentialAbilityStars: number
  personality: string
  attributes: PlayerAttributes
  traits: string[]
  scoutReport: ScoutReport
  preferredPositions: PositionFamiliarity[]
  stats: ElephantsStats
  /** Faux si aucune statistique sourcée n'est disponible : la fiche l'indique au lieu d'afficher des zéros. */
  statsKnown: boolean
  fmCalibrated: boolean
  /** Sélections et buts ajoutés depuis la collecte des statistiques, d'après
   *  les feuilles de match réelles de la fenêtre en cours (elephantsFixtures). */
  windowStats?: { caps: number; goals: number; opponents: string[] }
}

interface RealCallUpRaw {
  name: string
  club: string
  country: string
  position: 'Gardien' | 'Défenseur' | 'Milieu' | 'Attaquant'
  note?: string
  birthdate: string
  photoUrl?: string
  /** Niveau (0-100) calibré à partir de données Football Manager 24/25/26 (CA/PA, notes
   *  de rôle) trouvées pour ce joueur — sinon le niveau reste tiré aléatoirement. */
  tierOverride?: number
}

// Statistiques réelles (championnat/coupe de club de la saison en cours +
// carrière en sélection), recherchées individuellement pour chacun des 25
// Éléphants appelés — voir la note affichée sur chaque fiche joueur pour la
// méthode de collecte et ses limites (transfermarkt.com était inaccessible
// depuis cet environnement ; sources croisées : FotMob, sites officiels des
// clubs, presse sportive, Wikipedia — au 24 septembre 2026). Passes
// décisives en sélection laissées à 0 quand aucune source publique ne les
// dénombre (plutôt qu'estimées).
const ELEPHANTS_REAL_STATS: Record<string, ElephantsStats> = {
  'Yahia Fofana': {
    club: {
      championship: { competition: 'Süper Lig', matches: 27, goals: 0, assists: 1 },
      cup: { competition: 'Türkiye Kupası', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 39, goals: 0, assists: 0 },
  },
  'Mohamed Koné': {
    club: {
      championship: { competition: 'Jupiler Pro League', matches: 5, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de Belgique', matches: 2, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Alban Lafont': {
    club: {
      championship: { competition: 'Super League Greece', matches: 22, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de Grèce', matches: 5, goals: 0, assists: 0 },
    },
    national: { caps: 4, goals: 0, assists: 0 },
  },
  'Emmanuel Agbadou': {
    club: {
      championship: { competition: 'Süper Lig', matches: 4, goals: 1, assists: 1 },
      cup: { competition: 'Türkiye Kupası', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 18, goals: 1, assists: 0 },
  },
  'Evan Ndicka': {
    club: {
      championship: { competition: 'Serie A', matches: 23, goals: 3, assists: 0 },
      cup: { competition: 'Coppa Italia', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 28, goals: 0, assists: 0 },
  },
  'Ghislain Konan': {
    club: {
      championship: { competition: 'Liga Portugal', matches: 30, goals: 0, assists: 0 },
      cup: { competition: 'Taça de Portugal', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 57, goals: 0, assists: 0 },
  },
  'Kassoum Ouattara': {
    club: {
      championship: { competition: 'Süper Lig', matches: 6, goals: 0, assists: 0 },
      cup: { competition: 'Türkiye Kupası', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Ousmane Diomandé': {
    club: {
      championship: { competition: 'Liga Portugal', matches: 17, goals: 0, assists: 0 },
      cup: { competition: 'Taça de Portugal', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 14, goals: 1, assists: 0 },
  },
  'Christ Tapé': {
    club: {
      championship: { competition: 'Ligue 1', matches: 2, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Junior Diaz': {
    club: {
      championship: { competition: 'Ligue 2', matches: 0, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 1, goals: 0, assists: 0 },
  },
  'Luck Zogbé': {
    club: {
      championship: { competition: 'Ligue 1', matches: 9, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Amadou Koné': {
    club: {
      championship: { competition: 'Saudi Pro League', matches: 18, goals: 1, assists: 0 },
      cup: { competition: 'Coupe du Roi (Arabie saoudite)', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Eddy Doué': {
    club: {
      championship: { competition: 'Liga Portugal', matches: 7, goals: 0, assists: 0 },
      cup: { competition: 'Taça de Portugal', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Franck Kessié': {
    club: {
      championship: { competition: 'Serie A', matches: 2, goals: 0, assists: 0 },
      cup: { competition: 'Coppa Italia', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 101, goals: 14, assists: 0 },
  },
  'Ibrahim Sangaré': {
    club: {
      championship: { competition: 'Premier League', matches: 1, goals: 0, assists: 0 },
      cup: { competition: 'EFL Cup', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 61, goals: 12, assists: 0 },
  },
  'Christ Inao Oulaï': {
    club: {
      championship: { competition: 'Serie A', matches: 3, goals: 0, assists: 0 },
      cup: { competition: 'Coppa Italia', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 9, goals: 0, assists: 0 },
  },
  'Malick Yalcouyé': {
    club: {
      championship: { competition: 'Premier League', matches: 5, goals: 2, assists: 0 },
      cup: { competition: 'EFL Cup', matches: 1, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Patrick Zabi': {
    club: {
      championship: { competition: 'Ligue 1', matches: 3, goals: 0, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Ange-Yoan Bonny': {
    club: {
      championship: { competition: 'Serie A', matches: 3, goals: 1, assists: 0 },
      cup: { competition: 'Coppa Italia', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 5, goals: 0, assists: 0 },
  },
  'Bazoumana Touré': {
    club: {
      championship: { competition: 'Premier League', matches: 3, goals: 1, assists: 0 },
      cup: { competition: 'EFL Cup', matches: 1, goals: 1, assists: 0 },
    },
    national: { caps: 9, goals: 2, assists: 0 },
  },
  'Elye Wahi': {
    club: {
      championship: { competition: 'Ligue 1', matches: 2, goals: 1, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 9, goals: 1, assists: 0 },
  },
  'Yan Diomandé': {
    club: {
      championship: { competition: 'La Liga', matches: 6, goals: 0, assists: 1 },
      cup: { competition: 'Copa del Rey', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 14, goals: 3, assists: 0 },
  },
  'Rayan Fofana': {
    club: {
      championship: { competition: 'Ligue 1', matches: 2, goals: 1, assists: 0 },
      cup: { competition: 'Coupe de France', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
  'Nicolas Pépé': {
    club: {
      championship: { competition: 'La Liga', matches: 6, goals: 2, assists: 0 },
      cup: { competition: 'Copa del Rey', matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 60, goals: 14, assists: 0 },
  },
  'Yann Gboho': {
    club: {
      championship: { competition: 'Premier League', matches: 2, goals: 0, assists: 0 },
      cup: { competition: 'EFL Cup', matches: 1, goals: 0, assists: 1 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  },
}

export const elephantsCoach = 'Hervé Renard'
export const elephantsCallUpDate = '2026-11-05'
const elephantsCallUpRaw: RealCallUpRaw[] = [
  { name: 'Yahia Fofana', club: 'Çaykur Rizespor', country: 'Turquie', position: 'Gardien', birthdate: '2000-08-21', photoUrl: '/players/elephants/libre/yahia-fofana.webp' },
  { name: 'Mohamed Koné', club: 'Royal Charleroi SC', country: 'Belgique', position: 'Gardien', birthdate: '2002-03-07', photoUrl: '/players/elephants/libre/mohamed-kone.webp' },
  { name: 'Alban Lafont', club: 'Panathinaïkos', country: 'Grèce', position: 'Gardien', birthdate: '1999-01-23', photoUrl: '/players/elephants/libre/alban-lafont.webp' },
  { name: 'Emmanuel Agbadou', club: 'Beşiktaş', country: 'Turquie', position: 'Défenseur', birthdate: '1996-05-12', photoUrl: '/players/elephants/libre/emmanuel-agbadou.webp' },
  { name: 'Evan Ndicka', club: 'AS Roma', country: 'Italie', position: 'Défenseur', birthdate: '1999-08-20', photoUrl: '/players/elephants/libre/evan-ndicka.webp', tierOverride: 83 },
  { name: 'Kassoum Ouattara', club: 'Beşiktaş', country: 'Turquie', position: 'Défenseur', birthdate: '2004-10-14', photoUrl: '/players/elephants/selection-kassoum-ouattara.webp' },
  { name: 'Ousmane Diomandé', club: 'Sporting CP', country: 'Portugal', position: 'Défenseur', birthdate: '2002-06-04', photoUrl: '/players/elephants/libre/ousmane-diomande.webp', tierOverride: 78 },
  { name: 'Luck Zogbé', club: 'Stade Brestois 29', country: 'France', position: 'Défenseur', birthdate: '2005-03-24', photoUrl: '/players/elephants/selection-luck-zogbe.webp', note: 'Appelé en renfort après le forfait de Guéla Doué (blessure au mollet)' },
  { name: 'Franck Kessié', club: 'Atalanta BC', country: 'Italie', position: 'Milieu', birthdate: '1996-12-19', photoUrl: '/players/elephants/libre/franck-kessie.webp', tierOverride: 82 },
  { name: 'Ibrahim Sangaré', club: 'Nottingham Forest', country: 'Angleterre', position: 'Milieu', birthdate: '1997-12-02', photoUrl: '/players/elephants/libre/ibrahim-sangare.webp', tierOverride: 84 },
  { name: 'Christ Inao Oulaï', club: 'ACF Fiorentina', country: 'Italie', position: 'Milieu', birthdate: '2006-04-06', photoUrl: '/players/elephants/libre/christ-inao-oulai.webp' },
  { name: 'Malick Yalcouyé', club: 'Brighton & Hove Albion', country: 'Angleterre', position: 'Milieu', birthdate: '2005-11-18', photoUrl: '/players/elephants/selection-malick-yalcouye.webp' },
  { name: 'Patrick Zabi', club: 'Paris FC', country: 'France', position: 'Milieu', birthdate: '2006-09-24', photoUrl: '/players/elephants/selection-patrick-zabi.webp' },
  { name: 'Oumar Diakité', club: 'SK Sturm Graz', country: 'Autriche', position: 'Attaquant', birthdate: '2003-12-20', photoUrl: '/players/elephants/selection-oumar-diakite.webp', note: 'Appelé en renfort après le forfait d’Ange-Yoan Bonny (raison médicale), annoncé par la FIF le 9 novembre 2026 ; prêté par le Stade de Reims.' },
  { name: 'Bazoumana Touré', club: 'Newcastle United', country: 'Angleterre', position: 'Attaquant', birthdate: '2006-03-02', photoUrl: '/players/elephants/libre/bazoumana-toure.webp' },
  { name: 'Elye Wahi', club: 'OGC Nice', country: 'France', position: 'Attaquant', birthdate: '2003-01-06', photoUrl: '/players/elephants/libre/elye-wahi.webp' },
  { name: 'Yan Diomandé', club: 'Real Madrid', country: 'Espagne', position: 'Attaquant', birthdate: '2006-11-14', photoUrl: '/players/elephants/libre/yan-diomande.webp' },
  { name: 'Nicolas Pépé', club: 'Villarreal CF', country: 'Espagne', position: 'Attaquant', birthdate: '1995-05-29', photoUrl: '/players/elephants/libre/nicolas-pepe.webp', tierOverride: 74 },
  { name: 'Abdoul Ouattara', club: 'Ipswich Town', country: 'Angleterre', position: 'Défenseur', birthdate: '2005-10-22', photoUrl: '/players/elephants/selection-abdoul-ouattara.webp', note: 'Première convocation (liste du 5 novembre 2026). Début de saison : 11 matchs toutes compétitions, 1 but et 2 passes décisives (Panafrica Football).' },
  { name: 'Oumar Solet', club: 'Udinese', country: 'Italie', position: 'Défenseur', birthdate: '2000-02-07', photoUrl: '/players/elephants/selection-oumar-solet.webp', note: 'Première convocation (liste du 5 novembre 2026). Début de saison : 5 matchs de Serie A, 398 minutes (Panafrica Football).' },
  { name: 'Hassane Kamara', club: 'Udinese', country: 'Italie', position: 'Défenseur', birthdate: '1994-03-05', photoUrl: '/players/elephants/selection-hassane-kamara.webp', note: 'De retour dans la liste en novembre 2026.' },
  { name: 'Abdoulaye Kanté', club: 'Al-Ettifaq', country: 'Arabie saoudite', position: 'Milieu', birthdate: '2005-07-09', photoUrl: '/players/elephants/selection-abdoulaye-kante.webp', note: 'Première convocation (liste du 5 novembre 2026). Début de saison : 7 matchs de Saudi Pro League, 630 minutes, 1 passe décisive (Panafrica Football).' },
  { name: 'Yaya Kader Fofana', club: 'Stade de Reims', country: 'France', position: 'Milieu', birthdate: '2004-06-12', photoUrl: '/players/elephants/selection-yaya-kader-fofana.webp', note: 'Première convocation (liste du 5 novembre 2026). Début de saison : 11 matchs de Ligue 2, 9 buts et 2 passes décisives (Panafrica Football) ; joueur UNFP du mois de septembre en Ligue 2.' },
  { name: 'Amad Diallo', club: 'Manchester United', country: 'Angleterre', position: 'Attaquant', birthdate: '2002-07-11', photoUrl: '/players/elephants/libre/amad-diallo.webp', note: 'De retour dans la liste en novembre 2026.' },
  { name: 'Martial Godo', club: 'RC Strasbourg', country: 'France', position: 'Attaquant', birthdate: '2003-03-14', photoUrl: '/players/elephants/selection-martial-godo.webp', note: 'De retour dans la liste en novembre 2026.' },

]

function buildElephantsProfile(p: RealCallUpRaw): Omit<RealCallUp, 'flag'> {
  const keyAttrs = KEY_ATTRS_BY_POSITION[p.position] ?? []
  const tier = clampTier(p.tierOverride ?? rng.int(60, 96))

  const technical: Record<string, number> = {}
  for (const attr of TECHNICAL_ATTRS) {
    const isGkAttr = GK_ONLY_ATTRS.includes(attr)
    if (p.position === 'Gardien') {
      technical[attr] = isGkAttr ? genAttrValue(tier, keyAttrs.includes(attr)) : clampAttr(rng.int(4, 12))
    } else {
      technical[attr] = isGkAttr ? clampAttr(rng.int(1, 7)) : genAttrValue(tier, keyAttrs.includes(attr))
    }
  }
  const mental: Record<string, number> = {}
  for (const attr of MENTAL_ATTRS) mental[attr] = genAttrValue(tier, keyAttrs.includes(attr))
  const physical: Record<string, number> = {}
  for (const attr of PHYSICAL_ATTRS) physical[attr] = genAttrValue(tier, keyAttrs.includes(attr))

  const preferredPositions: PositionFamiliarity[] = [{ position: p.position, familiarity: rng.int(18, 20) }]
  for (const adj of POSITION_ADJACENCY[p.position] ?? []) {
    if (rng.bool(0.5)) preferredPositions.push({ position: adj.position, familiarity: rng.int(adj.range[0], adj.range[1]) })
  }

  const personality = rng.pick(PERSONALITIES)
  const traits = rng.pickN(TRAITS_POOL[p.position] ?? [], rng.int(2, 4))

  const allAttrs = [...Object.entries(technical), ...Object.entries(mental), ...Object.entries(physical)]
  const sortedAttrs = [...allAttrs].sort((a, b) => b[1] - a[1])
  const pros = sortedAttrs.slice(0, 3).map(([k, v]) => `${k} (${v}/20)`)
  const cons = sortedAttrs.slice(-2).map(([k, v]) => `${k} (${v}/20)`)
  const scoutReport: ScoutReport = {
    pros,
    cons,
    summary: `Sélectionné par Hervé Renard, ${p.name} évolue à ${p.club}. Profil technique estimé fort en ${sortedAttrs[0][0].toLowerCase()} et ${sortedAttrs[1][0].toLowerCase()}.`,
  }

  // Statistiques réelles (voir note affichée sur la fiche pour la méthode et
  // ses limites) — recherchées individuellement pour chacun des 25 appelés,
  // saison de club en cours, championnat et coupe nationale distinguées.
  const stats: ElephantsStats = ELEPHANTS_REAL_STATS[p.name] ?? {
    club: {
      championship: { competition: `Championnat (${p.country})`, matches: 0, goals: 0, assists: 0 },
      cup: { competition: `Coupe nationale (${p.country})`, matches: 0, goals: 0, assists: 0 },
    },
    national: { caps: 0, goals: 0, assists: 0 },
  }

  return {
    slug: slugify(p.name),
    name: p.name,
    club: p.club,
    country: p.country,
    position: p.position,
    note: p.note,
    birthdate: p.birthdate,
    photoUrl: p.photoUrl,
    currentAbilityStars: 0,
    potentialAbilityStars: 0,
    personality,
    stats,
    statsKnown: Boolean(ELEPHANTS_REAL_STATS[p.name]),
    attributes: { technical, mental, physical } as PlayerAttributes,
    traits,
    scoutReport,
    preferredPositions,
    fmCalibrated: p.tierOverride !== undefined,
  }
}

export const elephantsCallUp: RealCallUp[] = elephantsCallUpRaw
  .map(buildElephantsProfile)

// Étoiles Niveau actuel / Potentiel — calculées par rang au sein de la sélection (25 joueurs).
{
  const ranked = elephantsCallUp.map((p) => {
    const values = [...Object.values(p.attributes.technical), ...Object.values(p.attributes.mental), ...Object.values(p.attributes.physical)]
    const overall = values.reduce((a, b) => a + b, 0) / values.length
    const potential = Math.min(20, overall + growthHeadroom(ageFromBirthdate(p.birthdate)))
    return { player: p, overall, potential }
  })
  const byOverall = [...ranked].sort((a, b) => b.overall - a.overall)
  const byPotential = [...ranked].sort((a, b) => b.potential - a.potential)
  byOverall.forEach((r, i) => { r.player.currentAbilityStars = starsFromRank(i, byOverall.length) })
  byPotential.forEach((r, i) => { r.player.potentialAbilityStars = starsFromRank(i, byPotential.length) })
}

export function getElephantsPlayer(slug: string) {
  return elephantsCallUp.find((p) => p.slug === slug)
}

export interface RealFixtureEvent {
  minute: number
  /** Minutes de temps additionnel (ex. 5 pour « 90+5' »). */
  stoppage?: number
  type: 'goal' | 'penalty' | 'yellow' | 'red'
  team: 'civ' | 'opponent'
  scorer?: string
}

export interface RealFixtureCard {
  player: string
  team: 'civ' | 'opponent'
  type: 'yellow' | 'red'
}

export interface RealFixtureSubstitution {
  team: 'civ' | 'opponent'
  playerIn: string
  playerOut?: string
  minute?: number
}

export interface RealFixtureLineup {
  formation: string
  startingXI: string[]
}

export interface RealFixtureReferee {
  name: string
  assistants: string[]
  fourthOfficial?: string
}

export interface RealFixtureResult {
  civScore: number
  opponentScore: number
  events: RealFixtureEvent[]
  cards?: RealFixtureCard[]
  substitutions?: RealFixtureSubstitution[]
  lineups?: { civ: RealFixtureLineup; opponent: RealFixtureLineup }
  referee?: RealFixtureReferee
  attendance?: number
  source: string
}

export interface RealFixture {
  slug: string
  opponent: string
  date: string
  time: string
  venue: string
  competition: string
  home: boolean
  ticketCategories: { name: string; price: number; available: number }[]
  /** Résultat réel, ajouté une fois le match joué et confirmé par la presse —
   *  voir `source` sur le résultat. Absent tant que le match n'a pas eu lieu. */
  result?: RealFixtureResult
}

export const elephantsFixtures: RealFixture[] = [
  {
    slug: 'elephants-ghana-2026-09-24', opponent: 'Ghana', date: '2026-09-24', time: '19:00', venue: 'Stade de la Paix, Bouaké', competition: 'Éliminatoires CAN 2027, groupe C', home: true,
    ticketCategories: [{ name: 'VIP', price: 25000, available: 400 }, { name: 'Tribune officielle', price: 15000, available: 2200 }, { name: 'Tribune populaire', price: 5000, available: 12000 }],
    result: {
      civScore: 2,
      opponentScore: 0,
      events: [
        { minute: 44, type: 'goal', team: 'civ', scorer: 'Malick Yalcouyé' },
        { minute: 58, type: 'penalty', team: 'civ', scorer: 'Franck Kessié' },
      ],
      lineups: {
        civ: {
          formation: '4-3-3',
          startingXI: ['Yahia Fofana', 'Luck Zogbé', 'Ousmane Diomandé', 'Evan Ndicka', 'Ghislain Konan', 'Franck Kessié', 'Ibrahim Sangaré', 'Malick Yalcouyé', 'Nicolas Pépé', 'Ange-Yoan Bonny', 'Yan Diomandé'],
        },
        opponent: {
          formation: '4-4-2',
          startingXI: ['Lawrence Ati-Zigi', 'Kojo Oppong Peprah', 'Jerome Opoku', 'Gideon Mensah', 'Alexander Djiku', 'Caleb Yirenkyi', 'Kwasi Sibo', 'Abdul Fatawu Issahaku', 'Christopher Bonsu Baah', 'Ernest Nuamah', 'Brandon Thomas-Asante'],
        },
      },
      substitutions: [
        { team: 'civ', playerOut: 'Ibrahim Sangaré', playerIn: 'Christ Inao Oulaï' },
        { team: 'civ', playerOut: 'Nicolas Pépé', playerIn: 'Bazoumana Touré' },
        { team: 'civ', playerOut: 'Ange-Yoan Bonny', playerIn: 'Elye Wahi' },
        { team: 'opponent', playerOut: 'Kojo Oppong Peprah', playerIn: 'Ibrahim Sulemana', minute: 71 },
        { team: 'opponent', playerOut: 'Alexander Djiku', playerIn: 'Jonas Adjetey' },
        { team: 'opponent', playerOut: 'Christopher Bonsu Baah', playerIn: 'Augustine Boakye' },
        { team: 'opponent', playerIn: 'Felix Afena-Gyan' },
        { team: 'opponent', playerIn: 'Benjamin Tetteh' },
      ],
      cards: [
        { player: 'Christ Inao Oulaï', team: 'civ', type: 'yellow' },
        { player: 'Christopher Bonsu Baah', team: 'opponent', type: 'yellow' },
        { player: 'Brandon Thomas-Asante', team: 'opponent', type: 'yellow' },
      ],
      referee: { name: 'Mustapha Ghorbal (Algérie)', assistants: ['Abbes Zerhouni', 'Gourani Mokrane'], fourthOfficial: 'Loutfi Bekouassa' },
      source: 'Résultat réel confirmé par la presse ivoirienne et internationale (Al Jazeera, ESPN, Connectionivoirienne, L’Intelligent d’Abidjan) : victoire 2-0 pour les débuts d’Hervé Renard sur le banc des Éléphants.',
    },
  },
  {
    slug: 'elephants-somalie-2026-09-29', opponent: 'Somalie', date: '2026-09-29', time: '19:00', venue: 'Stade Félix Houphouët-Boigny, Abidjan', competition: 'Éliminatoires CAN 2027, groupe C', home: true,
    ticketCategories: [{ name: 'VIP', price: 25000, available: 500 }, { name: 'Tribune officielle', price: 15000, available: 3000 }, { name: 'Tribune populaire', price: 5000, available: 15000 }],
    result: {
      civScore: 2,
      opponentScore: 0,
      events: [
        { minute: 88, type: 'goal', team: 'civ', scorer: 'Yann Gboho' },
        { minute: 90, stoppage: 5, type: 'goal', team: 'civ', scorer: 'Bazoumana Touré' },
      ],
      lineups: {
        civ: {
          formation: '4-4-2',
          startingXI: ['Yahia Fofana', 'Luck Zogbé', 'Emmanuel Agbadou', 'Evan Ndicka', 'Ghislain Konan', 'Christ Inao Oulaï', 'Franck Kessié', 'Malick Yalcouyé', 'Yan Diomandé', 'Nicolas Pépé', 'Elye Wahi'],
        },
        opponent: {
          formation: '4-3-3',
          startingXI: ['Ibrahim Fiki', 'Ali Omar', 'Abel Gigli', 'Faisal Abubakar', 'Mohamed Mohamed', 'Mohamed Omar', 'Abdirahman Sharif', 'Mukhtar Suleiman', 'Sabriye', 'Bilal Njie', 'Sakariya Hassan'],
        },
      },
      substitutions: [
        { team: 'civ', playerOut: 'Nicolas Pépé', playerIn: 'Bazoumana Touré', minute: 65 },
        { team: 'civ', playerIn: 'Rayan Fofana', minute: 65 },
        { team: 'civ', playerIn: 'Patrick Zabi', minute: 65 },
        { team: 'civ', playerOut: 'Franck Kessié', playerIn: 'Yann Gboho', minute: 82 },
      ],
      source: 'Résultat réel confirmé par la presse ivoirienne, africaine et internationale (Supersport CI, Abidjan.net, Foot Mercato, Africa Top Sports, AfricaSoccer, ESPN) : victoire 2-0 arrachée en fin de match, 0-0 à la pause ; la Côte d’Ivoire prend la tête du groupe C. Minutes des buts légèrement différentes selon les sources (Gboho entre la 87e et la 89e, Touré à 90+4 ou 90+5). Compositions : Afrique-sur7 et Africa Top Sports ; triple changement vers la 65e (Wahi, Pépé et Oulaï remplacés par Rayan Fofana, Patrick Zabi et Bazoumana Touré, seul le remplacement de Pépé par Touré est attribué précisément), Gboho entré à la place de Kessié (82e).',
    },
  },
  { slug: 'elephants-cameroun-2026-10-03', opponent: 'Cameroun', date: '2026-10-03', time: '19:00', venue: 'Stade Alassane Ouattara, Ebimpé', competition: 'Match amical', home: true, ticketCategories: [{ name: 'VIP', price: 50000, available: 600 }, { name: 'Tribune centrale', price: 10000, available: 6000 }, { name: 'Tribune latérale', price: 5000, available: 18000 }, { name: 'Virages (populaire)', price: 2000, available: 30000 }],
    result: {
      civScore: 0,
      opponentScore: 1,
      events: [
        { minute: 46, type: 'goal', team: 'opponent', scorer: 'Bil Nsongo' },
      ],
      source: 'Résultat réel confirmé par la presse ivoirienne, camerounaise et internationale (Foot Mercato, Connectionivoirienne, Africa Top Sports, Camfoot, Afrik-Foot, VAVEL, ESPN) : défaite 1-0 des Éléphants, alignés avec une équipe largement remaniée, à Ebimpé. 0-0 à la pause, but de Bil Nsongo dès la reprise (46e). Compositions et passeur décisif non retenus : les sources divergent ou ne donnent que des noms partiels.',
    } },
  { slug: 'elephants-gambie-2026-11-12', opponent: 'Gambie', date: '2026-11-12', time: '19:00', venue: 'Stade de la Paix, Bouaké', competition: 'Éliminatoires CAN 2027, groupe C', home: true, ticketCategories: [],
    result: {
      civScore: 2,
      opponentScore: 1,
      events: [
        { minute: 17, type: 'goal', team: 'civ', scorer: 'Malick Yalcouyé' },
        { minute: 24, type: 'goal', team: 'civ', scorer: 'Elye Wahi' },
        { minute: 38, type: 'goal', team: 'opponent', scorer: 'Musa Barrow' },
      ],
      source: 'Résultat réel confirmé par l’AIP, Fratmat, Koaci, Foot Africa, Bénin Web TV et AfricaSoccer : victoire 2-1 au stade de la Paix de Bouaké, la Côte d’Ivoire prend seule la tête du groupe C (9 points après trois journées). Buts de Malick Yalcouyé (17e, passe de Nicolas Pépé) et d’Elye Wahi (24e, passe de Yan Diomandé, premier but en sélection), réduction du score de Musa Barrow (38e, passe d’Alagie Saine) selon l’AIP.',
    } },
  { slug: 'gambie-elephants-2026-11-17', opponent: 'Gambie', date: '2026-11-17', time: '16:00', venue: 'Independence Stadium, Bakau', competition: 'Éliminatoires CAN 2027, groupe C', home: false, ticketCategories: [],
    result: {
      civScore: 2,
      opponentScore: 2,
      events: [
        { minute: 13, type: 'goal', team: 'civ', scorer: 'Luc Zogbé' },
        { minute: 69, type: 'goal', team: 'opponent' },
        { minute: 90, stoppage: 7, type: 'goal', team: 'civ', scorer: 'Christ Inao Oulaï' },
      ],
      source: 'Résultat réel confirmé par Le360, Koaci, Bénin Web TV, Africa Top Sports, DailySports et AfricaSoccer : nul 2-2 à Bakau : égalisation de Christ Inao Oulaï dans le temps additionnel (90+7 selon Koaci ; 90e, 90+8 selon d’autres sources). La Côte d’Ivoire reste en tête du groupe C avec 10 points, devant la Gambie (7). Ouverture du score de Luc Zogbé (13e) selon Bénin Web TV ; un but gambien à la 69e, l’autre but gambien (minute et buteurs) non communiqué dans les sources consultées.',
    } },
]

export const elephantsSourceNote = 'Sélection et calendrier réels, communiqués par la FIF et relayés par la presse ivoirienne et internationale (mondialsport.ci, connectionivoirienne.net, koaci.com, footmercato.net, abidjan.net, africatopsports.com, ami-sportif.com, foot-africa.com, pulse.ci, supersport.ci, africafootunited.com, panafricafootball.com), liste du 5 novembre 2026 ; fenêtre de novembre : Côte d’Ivoire – Gambie 2-1 le 12 novembre (Bouaké), Gambie – Côte d’Ivoire 2-2 le 17 novembre (Bakau) ; la Côte d’Ivoire mène le groupe C avec 10 points. La Somalie, sans stade homologué, se déplace à Abidjan pour son match à domicile.'

// Les statistiques en sélection d'ELEPHANTS_REAL_STATS ont été relevées
// avant cette fenêtre : chaque match joué depuis (composition de départ +
// entrées en jeu, buteurs) y est ajouté automatiquement dès que son résultat
// et sa feuille de match sont renseignés dans elephantsFixtures.
for (const f of elephantsFixtures) {
  const r = f.result
  if (!r?.lineups) continue
  const played = new Set([...r.lineups.civ.startingXI, ...(r.substitutions ?? []).filter((s) => s.team === 'civ').map((s) => s.playerIn)])
  for (const p of elephantsCallUp) {
    const goals = r.events.filter((e) => e.team === 'civ' && (e.type === 'goal' || e.type === 'penalty') && e.scorer === p.name).length
    if (!played.has(p.name) && !goals) continue
    p.windowStats ??= { caps: 0, goals: 0, opponents: [] }
    p.windowStats.caps++
    p.windowStats.goals += goals
    p.windowStats.opponents.push(f.opponent)
    p.stats.national.caps++
    p.stats.national.goals += goals
  }
}

export function getElephantsFixture(slug: string) {
  return elephantsFixtures.find((f) => f.slug === slug)
}

/** Premier match de la fenêtre qui n'a pas encore de résultat réel renseigné
 *  — à utiliser partout où le site affiche « le prochain match » des
 *  Éléphants, plutôt que elephantsFixtures[0] qui reste le premier de la
 *  liste même une fois ce match joué. */
/** Prochaine échéance annoncée des Éléphants lorsque le match n'a pas encore
 *  de date officielle (affichée dans le bandeau de l'accueil). */
// Fenêtre de novembre 2026 jouée (Gambie, 2-1 puis 2-2) ; prochaine fenêtre non encore annoncée.
export const elephantsNextWindow: { opponent: string; competition: string; period: string; source: string } | null = {
  opponent: 'Ghana',
  competition: 'Éliminatoires CAN 2027, groupe C, 5e journée, puis Somalie le 28 mars (6e journée)',
  period: '24 mars 2027',
  source: 'AIP (« Eliminatoires CAN 2027 : les Eléphants en bonne position avant les deux dernières journées », 19 novembre 2026) : la Côte d’Ivoire, leader du groupe C (10 points), affrontera le Ghana le 24 mars 2027 puis la Somalie le 28 mars ; dernières journées du 22 au 30 mars 2027. Stades et horaires non encore communiqués.',
}

/** Prochaine échéance annoncée par sélection, quand le match n'a pas encore de date. */
export const nationalTeamNextWindow: Record<string, string> = {
  'nt-elephantes': 'Cameroun : Éliminatoires JO 2028, 3e tour (fenêtre FIFA du 23 février au 6 mars 2027)',
}

export function nextElephantsFixture(): RealFixture | undefined {
  return elephantsFixtures.find((f) => !f.result)
}

/** Dernier match joué des Éléphants (avec résultat renseigné). */
export function lastElephantsFixture(): RealFixture | undefined {
  return [...elephantsFixtures].reverse().find((f) => f.result)
}

/** Derniers résultats d'une sélection (matchs joués, du plus récent au plus ancien). */
export function lastResultsFor(teamId: string) {
  return internationalFixtures
    .filter((f) => f.teamId === teamId && f.result)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

export function nextFixtureFor(teamId: string) {
  // Un match reste « prochain » jusqu'au lendemain de sa date, tant qu'il n'a pas de résultat.
  const now = Date.now() - 24 * 3600 * 1000
  return internationalFixtures
    .filter((f) => f.teamId === teamId && !f.result && +new Date(f.date) >= now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))[0]
}

// ---------------------------------------------------------------------------
// News, Videos
// ---------------------------------------------------------------------------
export const newsCategories = ['Éléphants', 'Éléphantes', 'Ligue 1', 'Féminin', 'Amateur', 'Clubs', 'Jeunes', 'Compétitions', 'Arbitrage', 'Formation', 'Fédération', 'Engagement sociétal', 'Futsal', 'Beach Soccer']

// Actualités fédérales : rédigées automatiquement à partir des données réelles
// déjà vérifiées et sourcées sur le site (résultats, programmes, classement
// FIFA) — aucun texte inventé. Elles se mettent à jour d'elles-mêmes à chaque
// nouveau score ajouté ; la rédaction peut publier ses propres articles depuis
// l'administration (ils s'affichent en tête).
const frDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const ordinal = (n: number) => (n === 1 ? '1re' : `${n}e`)
const PRESS_OUTLETS = ['Supersport CI', 'ami-sportif', 'Foot Africa', 'Sport-Ivoire', 'DailySports', 'Le Patriote', 'L’Infodrome', 'Fratmat', 'AIP', 'Abidjan.net', 'Africasport', 'Mondialsport', 'Afrik-Foot', 'Linfodrome']

function leagueRoundArticles(competitionId: string, label: string, category: string): Article[] {
  const played = realLigue1Matches.filter((m) => m.competitionId === competitionId)
  const days = [...new Set(played.map((m) => m.matchday))].sort((a, b) => a - b)
  return days.map((day) => {
    const list = played.filter((m) => m.matchday === day).sort((a, b) => a.date.localeCompare(b.date))
    const last = list[list.length - 1]
    const pending = list.filter((m) => m.scoreConfirmed === false).length
    const lines = list.map((m) => {
      const scorers = m.events.filter((e) => e.type === 'goal' && e.player).map((e) => `${e.player}${e.minute ? ` (${e.minute}e)` : ''}`)
      return `${m.homeClub} ${m.homeScore}-${m.awayScore} ${m.awayClub}${m.scoreConfirmed === false ? ' (score à confirmer)' : ''}${scorers.length ? `, buts : ${scorers.join(', ')}` : ''}.`
    })
    const goals = list.reduce((t, m) => t + m.homeScore + m.awayScore, 0)
    const title = `${label}, ${ordinal(day)} journée : ${list.length} résultat${list.length > 1 ? 's' : ''}, ${goals} but${goals > 1 ? 's' : ''}`
    return {
      id: `auto-${competitionId}-j${day}`,
      slug: `${slugify(label)}-${day}e-journee-resultats`,
      title,
      category,
      excerpt: `${lines.slice(0, 2).join(' ')}${list.length > 2 ? ' …' : ''}`,
      body: [
        `Les résultats de la ${ordinal(day)} journée de ${label} (saison 2026-2027), du ${frDate(list[0].date)} au ${frDate(last.date)} :`,
        ...lines,
        ...(pending ? [`${pending} score${pending > 1 ? 's' : ''} relayé${pending > 1 ? 's' : ''} par une seule source de presse : ${pending > 1 ? 'ils seront confirmés' : 'il sera confirmé'} dès qu’une seconde source ou la feuille de match officielle sera disponible.`] : []),
        `Sources : ${PRESS_OUTLETS.filter((o) => list.some((m) => m.source.toLowerCase().includes(o.toLowerCase()))).join(', ') || 'presse sportive ivoirienne'}. Classement et détails des matchs sur la page de la compétition.`,
      ],
      author: 'Rédaction FIF Digital',
      date: `${last.date}T22:00:00Z`,
      image: '',
      tags: [label, `${ordinal(day)} journée`, 'Résultats'],
    }
  })
}

function elephantsArticles(): Article[] {
  return elephantsFixtures.filter((f) => f.result).map((f) => {
    const r = f.result!
    const goals = r.events.filter((e) => (e.type === 'goal' || e.type === 'penalty'))
    const civGoals = goals.filter((e) => e.team === 'civ').map((e) => `${e.scorer ?? 'buteur non communiqué'} (${e.minute}${e.stoppage ? `+${e.stoppage}` : ''}e${e.type === 'penalty' ? ', sur penalty' : ''})`)
    const oppGoals = goals.filter((e) => e.team === 'opponent').map((e) => `${e.scorer ?? 'buteur non communiqué'} (${e.minute}e)`)
    const verdict = r.civScore > r.opponentScore ? 'victoire' : r.civScore < r.opponentScore ? 'défaite' : 'match nul'
    return {
      id: `auto-${f.slug}`,
      slug: `${f.slug}-compte-rendu`,
      title: `Éléphants : ${verdict} ${r.civScore}-${r.opponentScore} face ${/^[AEIOUÉ]/i.test(f.opponent) ? 'à l’' : 'au '}${f.opponent}`.replace('au Somalie', 'à la Somalie').replace('au Gambie', 'à la Gambie'),
      category: 'Éléphants',
      excerpt: `${f.competition}, ${frDate(f.date)}, ${f.venue} : Côte d’Ivoire ${r.civScore}-${r.opponentScore} ${f.opponent}.`,
      body: [
        `${f.competition}. Le ${frDate(f.date)} au ${f.venue}, la Côte d’Ivoire et ${f.opponent === 'Cameroun' || f.opponent === 'Ghana' ? 'le' : 'la'} ${f.opponent} se sont quittés sur le score de ${r.civScore}-${r.opponentScore}.`,
        civGoals.length ? `Buts ivoiriens : ${civGoals.join(', ')}.` : 'Aucun but ivoirien.',
        ...(oppGoals.length ? [`Pour ${f.opponent} : ${oppGoals.join(', ')}.`] : []),
        `Source : ${r.source}`,
      ],
      author: 'Rédaction FIF Digital',
      date: `${f.date}T22:00:00Z`,
      image: '',
      tags: ['Éléphants', f.competition.split(', ')[0], f.opponent],
    }
  })
}

function otherSelectionArticles(): Article[] {
  return internationalFixtures.filter((f) => f.result).map((f) => {
    const team = nationalTeams.find((t) => t.id === f.teamId)
    const r = f.result!
    return {
      id: `auto-${f.id}`,
      slug: `${f.id.replace(/^ntf-/, '')}-resultat`,
      title: `${team?.name ?? 'Sélection'} : Côte d’Ivoire ${r.civ}-${r.opp} ${f.opponent}${r.confirmed === false ? ' (score à confirmer)' : ''}`,
      category: team?.gender === 'F' ? 'Éléphantes' : 'Jeunes',
      excerpt: `${f.competition}, ${frDate(f.date)} : Côte d’Ivoire ${r.civ}-${r.opp} ${f.opponent}.`,
      body: [
        `${f.competition}, le ${frDate(f.date)}${f.venue ? ` (${f.venue})` : f.home ? ' (à domicile)' : ''} : Côte d’Ivoire ${r.civ}-${r.opp} ${f.opponent}.`,
        ...(r.scorers ? [`Buteuses et buteurs : ${r.scorers}.`] : []),
        ...(f.source ? [`Sources : ${f.source}`] : []),
      ],
      author: 'Rédaction FIF Digital',
      date: f.date,
      image: '',
      tags: [team?.name ?? 'Sélection', f.competition.split(', ')[0], f.opponent],
    }
  })
}

const fifaRankingArticle: Article = {
  id: 'auto-classement-fifa-2026-10',
  slug: 'classement-fifa-octobre-2026-cote-divoire-29e',
  title: 'Classement FIFA : la Côte d’Ivoire remonte au 29e rang mondial',
  category: 'Éléphants',
  excerpt: 'Au classement FIFA du 7 octobre 2026, les Éléphants gagnent deux places et retrouvent le top 30 mondial.',
  body: [
    'Au classement mondial FIFA publié le 7 octobre 2026, la Côte d’Ivoire gagne deux places et occupe le 29e rang, de retour dans le top 30 six ans après.',
    'Cette progression fait suite aux deux victoires des Éléphants en éliminatoires de la CAN 2027 (2-0 contre le Ghana, 2-0 contre la Somalie). La défaite en match amical contre le Cameroun (0-1, 3 octobre) n’a pas empêché la remontée.',
    'Prochaine mise à jour du classement : novembre 2026, après la 3e journée des éliminatoires contre la Gambie.',
    'Sources : Connectionivoirienne et ami-sportif.com (7 octobre 2026).',
  ],
  author: 'Rédaction FIF Digital',
  date: '2026-10-07T12:00:00Z',
  image: '',
  tags: ['Éléphants', 'Classement FIFA'],
}

const gohourouArticle: Article = {
  id: 'nomination-gohourou-2026-12',
  slug: 'armand-gohourou-directeur-de-cabinet-du-president-de-la-fif',
  title: 'Armand Gohourou nommé directeur de cabinet du président de la FIF',
  category: 'Fédération',
  excerpt: 'Directeur exécutif de la FIF depuis mai 2022, Désiré Armand Gohourou devient directeur de cabinet de Yacine Idriss Diallo.',
  body: [
    'Désiré Armand Gohourou est nommé directeur de cabinet du président de la FIF, Yacine Idriss Diallo.',
    'Il était directeur exécutif de la Fédération depuis mai 2022. Ses fonctions à ce poste ont pris fin le 31 décembre 2026.',
    'Selon Mondialsport, Pascal Deto, jusque-là directeur exécutif adjoint, assure l’intérim à la direction exécutive. La FIF a annoncé une procédure de recrutement pour ce poste.',
    'Sources : Mondialsport (17 et 31 décembre 2026) et Supersport CI (1er janvier 2027).',
  ],
  author: 'Rédaction FIF Digital',
  date: '2026-12-31T13:15:00Z',
  image: '',
  tags: ['Fédération', 'Nomination'],
}

const hattabArticle: Article = {
  id: 'depart-hattab-dtn-2026-12',
  slug: 'lounis-hattab-quitte-la-direction-technique-nationale',
  title: 'Lounis Hattab quittera la Direction technique nationale le 31 janvier 2027',
  category: 'Fédération',
  excerpt: 'Le directeur technique national part deux ans avant la fin de son contrat, pour des raisons personnelles. La FIF a lancé un appel à candidatures.',
  body: [
    'La FIF a annoncé dans un communiqué, le 28 décembre 2026, le départ anticipé de son directeur technique national, Lounis Hattab. Il quittera ses fonctions le 31 janvier 2027.',
    'En poste depuis début 2025, il avait un contrat jusqu’en janvier 2029. Il a demandé à mettre fin à sa mission pour des raisons personnelles. La FIF a pris acte de sa décision et salué son travail.',
    'Le 29 décembre, la FIF a lancé un appel à candidatures pour le poste. La personne recrutée concevra la politique technique nationale, pour le football masculin, féminin et des jeunes, et supervisera la formation des entraîneurs.',
    'Sources : Supersport CI (28 et 29 décembre 2026) et Mondialsport (29 décembre 2026).',
  ],
  author: 'Rédaction FIF Digital',
  date: '2026-12-29T15:45:00Z',
  image: '',
  tags: ['Fédération', 'Direction technique nationale'],
}

export const articles: Article[] = [
  gohourouArticle,
  hattabArticle,
  ...leagueRoundArticles('comp-l1', 'Ligue 1', 'Ligue 1'),
  ...leagueRoundArticles('comp-l2', 'Ligue 2', 'Compétitions'),
  ...elephantsArticles(),
  ...otherSelectionArticles(),
  fifaRankingArticle,
].sort((a, b) => b.date.localeCompare(a.date))
articles.forEach((a, i) => { a.featured = i === 0 })

export const videoCategories = ['Live', 'Matchs', 'Résumés', 'Inside', 'Interviews', 'Conférences', 'Documentaires', 'Archives', 'Jeunes', 'Féminin', 'Futsal']
// FIF TV : aucune vidéo fictive. Les vidéos officielles sont publiées depuis
// l'administration (collection « Vidéos ») et s'affichent ici.
export const videos: Video[] = []

// ---------------------------------------------------------------------------
// Academies, Training, Products, Tickets
// ---------------------------------------------------------------------------
export const academies: Academy[] = Array.from({ length: 18 }, (_, i) => {
  const city = rng.pick(cities)
  const name = `Académie ${rng.pick(['Espoir', 'Avenir', 'Étoile', 'Talents', 'Nouvelle Génération', 'Excellence'])} de ${city.name}`
  return {
    id: `academy-${i}`,
    slug: `${slugify(name)}-${i}`,
    name,
    cityId: city.id,
    founded: rng.int(2005, 2022),
    status: rng.bool(0.75) ? 'Agréée FIF' : 'En cours d’agrément',
    categories: rng.pickN(['U10', 'U12', 'U14', 'U15', 'U17'], rng.int(2, 4)),
  }
})


export const productCategories = ['Maillots', 'Tenues', 'Enfants', 'Femmes', 'Accessoires', 'Ballons', 'Écharpes', 'Casquettes']
const productNamer: Record<string, () => string> = {
  Maillots: () => `Maillot Éléphants ${rng.bool() ? 'Domicile' : 'Extérieur'}`,
  Tenues: () => `Tenue d’entraînement Éléphants`,
  Enfants: () => `Maillot Enfant Éléphants ${rng.bool() ? 'Domicile' : 'Extérieur'}`,
  Femmes: () => `Maillot Femme Éléphantes`,
  Accessoires: () => `Bracelet FIF Côte d’Ivoire`,
  Ballons: () => `Ballon Officiel FIF`,
  Écharpes: () => `Écharpe Éléphants`,
  Casquettes: () => `Casquette FIF Côte d’Ivoire`,
}
const generatedProducts: Product[] = Array.from({ length: 24 }, (_, i) => {
  const category = productCategories[i % productCategories.length]
  return {
    id: `product-${i}`,
    name: productNamer[category](),
    category,
    price: rng.int(6, 65) * 1000,
    colors: rng.pickN(['Orange', 'Vert', 'Blanc'], rng.int(1, 3)),
    sizes: rng.pickN(['XS', 'S', 'M', 'L', 'XL', 'XXL'], rng.int(3, 6)),
    image: `https://picsum.photos/seed/product-${i}/700/700`,
    customizable: category === 'Maillots',
  }
})

// Articles réels de la boutique (photos fournies). Prix indicatifs, à ajuster.
const SHOE_SIZES = ['38', '39', '40', '41', '42', '43', '44', '45']
const SHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const realProducts: Product[] = ([
  { slug: 'maillot-domicile-2-etoiles', name: 'Maillot Éléphants Domicile, édition 2 étoiles', category: 'Maillots', price: 45000, colors: ['Orange'], badge: 'Puma', description: 'Maillot orange domicile Puma, écusson FIF et deux étoiles (1992, 2015).', customizable: true },
  { slug: 'maillot-vert-blanc-mandala', name: 'Maillot Éléphants Vert & Blanc à rosaces', category: 'Maillots', price: 45000, colors: ['Vert', 'Blanc'], badge: 'Puma', description: 'Maillot Puma dégradé vert et blanc, motifs rosaces, écusson trois étoiles.', customizable: true },
  { slug: 'maillot-blanc-floral', name: 'Maillot Éléphants Blanc à motifs soleils', category: 'Maillots', price: 45000, colors: ['Blanc'], badge: 'Puma', description: 'Maillot Puma blanc, motifs soleils et palmiers orange et vert, écusson trois étoiles.', customizable: true },
  { slug: 'maillot-motifs-vert-orange', name: 'Maillot Éléphants Vert & Orange à motifs', category: 'Maillots', price: 40000, colors: ['Vert', 'Orange'], badge: 'Puma', description: 'Maillot Puma aux motifs graphiques orange et blancs sur fond vert sombre.', customizable: true },
  { slug: 'maillot-retro-kappa', name: 'Maillot rétro Côte d’Ivoire, Kappa', category: 'Rétro', price: 35000, colors: ['Vert', 'Orange', 'Blanc'], badge: 'Kappa', description: 'Maillot rétro Kappa à bandes verticales orange, blanc et vert, col polo.', customizable: false },
  { slug: 'maillot-retro-col-polo', name: 'Maillot rétro « Elephants » col polo', category: 'Rétro', price: 20000, colors: ['Vert', 'Orange', 'Blanc'], description: 'Maillot vert col polo blanc, éléphant imprimé et inscription « Elephants ».', customizable: false },
  { slug: 'maillot-supporter-pinceau', name: 'Maillot supporter Côte d’Ivoire, coups de pinceau', category: 'Supporters', price: 15000, colors: ['Blanc', 'Orange', 'Vert'], description: 'Maillot supporter blanc aux traits orange et vert, drapeau ivoirien.', customizable: true },
  { slug: 'maillot-dikali-tricolore', name: 'Maillot tricolore Côte d’Ivoire, Dikali', category: 'Supporters', price: 15000, colors: ['Orange', 'Blanc', 'Vert'], badge: 'Dikali', description: 'Maillot blanc à bandes verticales vert et orange, marque Dikali.', customizable: true },
  { slug: 'tenue-petits-poteaux', name: 'Tenue complète Côte d’Ivoire, Petits Poteaux', category: 'Tenues', price: 25000, colors: ['Orange', 'Blanc'], badge: 'QR Sport', description: 'Maillot, short et chaussettes orange à motif éléphant, floqués « Côte d’Ivoire 10 », FIFPP (petits poteaux).', customizable: true },
  { slug: 'ballon-pokou-can-2023', name: 'Ballon officiel CAN 2023 « Pokou »', category: 'Ballons', price: 30000, colors: ['Blanc', 'Vert', 'Orange'], badge: 'Puma', description: 'Ballon officiel Puma de la CAN Côte d’Ivoire 2023, baptisé en hommage à Laurent Pokou.', customizable: false },
  { slug: 'crampons-predator-orange', name: 'Crampons adidas Predator sans lacets', category: 'Crampons', price: 90000, colors: ['Orange', 'Noir'], badge: 'adidas', description: 'Crampons adidas Predator orange et noir, tige sans lacets.', customizable: false },
  { slug: 'crampons-noir-jaune', name: 'Crampons montants noir & jaune fluo', category: 'Crampons', price: 35000, colors: ['Noir', 'Jaune'], description: 'Crampons à col montant, noir, jaune fluo et orange.', customizable: false },
  { slug: 'crampons-orange-jaune', name: 'Crampons orange & jaune', category: 'Crampons', price: 25000, colors: ['Orange', 'Jaune'], description: 'Crampons moulés orange à bandes jaunes.', customizable: false },
  { slug: 'crampons-rouges', name: 'Crampons rouges', category: 'Crampons', price: 20000, colors: ['Rouge', 'Blanc'], description: 'Crampons moulés rouges à motifs blancs.', customizable: false },
  { slug: 'crampons-jaune-bleu', name: 'Crampons jaune & bleu', category: 'Crampons', price: 20000, colors: ['Jaune', 'Bleu'], description: 'Crampons moulés jaune fluo et bleu roi.', customizable: false },
  { slug: 'gourde-quechua', name: 'Gourde Quechua 0,6 L', category: 'Accessoires', price: 7000, colors: ['Vert d’eau'], badge: 'Quechua', description: 'Gourde isotherme 0,6 litre avec bouchon à paille.', customizable: false },
] as (Omit<Product, 'id' | 'sizes' | 'image' | 'photo'> & { slug: string })[]).map(({ slug, ...p }) => ({
  ...p,
  id: `boutique-${slug}`,
  sizes: p.category === 'Crampons' ? SHOE_SIZES : ['Ballons', 'Accessoires'].includes(p.category) ? [] : SHIRT_SIZES,
  image: `/boutique/${slug}.jpg`,
  photo: `/boutique/${slug}.jpg`,
}))

export const products: Product[] = [...realProducts, ...generatedProducts]

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------
export function getClub(slug: string) { return clubs.find((c) => c.slug === slug) }
export function getPlayer(slug: string) { return players.find((p) => p.slug === slug) }
export function getCompetition(slug: string) { return competitions.find((c) => c.slug === slug) }
export function getTeam(slug: string) { return nationalTeams.find((t) => t.slug === slug) }
export function getArticle(slug: string) { return articles.find((a) => a.slug === slug) }
export function getStadium(slug: string) { return stadiums.find((s) => s.slug === slug) }
export function getVideo(slug: string) { return videos.find((v) => v.slug === slug) }
export function getAcademy(slug: string) { return academies.find((a) => a.slug === slug) }
export function getMatch(id: string) { return matches.find((m) => m.id === id) }
export function getCity(id: string) { return cities.find((c) => c.id === id) }
export function getRegion(id: string) { return regions.find((r) => r.id === id) }
export function getStadiumById(id: string) { return stadiums.find((s) => s.id === id) }
export function getClubById(id: string) { return clubs.find((c) => c.id === id) }
export function getPlayerById(id: string) { return players.find((p) => p.id === id) }
export function getRefereeById(id: string) { return referees.find((r) => r.id === id) }
export function getCoachById(id: string) { return coaches.find((c) => c.id === id) }
export function matchesOf(clubId: string) { return matches.filter((m) => m.homeClubId === clubId || m.awayClubId === clubId).sort((a, b) => +new Date(a.date) - +new Date(b.date)) }
export { cityName }

export function upcomingMatches(limit = 6) {
  return matches
    // Un match dont l'heure est passée (score en attente) n'est plus « à venir ».
    .filter((m) => m.status === 'À venir' && (m.dateConfirmed === false || Date.now() <= new Date(m.date).getTime() + 2 * 3600 * 1000))
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))
    .slice(0, limit)
}

export function recentResults(limit = 6) {
  return matches
    .filter((m) => m.status === 'Terminé')
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, limit)
}

export function liveMatches() {
  return matches.filter((m) => m.status === 'Live')
}

// Global smart search across entities -------------------------------------
export interface SearchResult {
  type: 'joueur' | 'club' | 'match' | 'compétition' | 'article' | 'vidéo' | 'arbitre' | 'stade' | 'formation'
  title: string
  subtitle: string
  href: string
}

export function globalSearch(query: string): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const results: SearchResult[] = []
  for (const p of players) {
    if (p.name.toLowerCase().includes(q)) {
      const club = getClubById(p.clubId)
      results.push({ type: 'joueur', title: p.name, subtitle: `${p.position} · ${club?.name ?? ''}`, href: `/joueurs/${p.slug}` })
    }
  }
  for (const c of clubs) {
    if (c.name.toLowerCase().includes(q)) {
      results.push({ type: 'club', title: c.name, subtitle: cityName(c.cityId), href: `/clubs/${c.slug}` })
    }
  }
  for (const c of competitions) {
    if (c.name.toLowerCase().includes(q)) {
      results.push({ type: 'compétition', title: c.name, subtitle: c.category, href: `/competitions/${c.slug}` })
    }
  }
  for (const a of articles) {
    if (a.title.toLowerCase().includes(q)) {
      results.push({ type: 'article', title: a.title, subtitle: a.category, href: `/actualites/${a.slug}` })
    }
  }
  for (const r of referees) {
    if (r.name.toLowerCase().includes(q)) {
      results.push({ type: 'arbitre', title: r.name, subtitle: r.category ?? `${r.matchesOfficiated} match(s)`, href: `/officiels/arbitres/${r.slug}` })
    }
  }
  for (const s of stadiums) {
    if (s.name.toLowerCase().includes(q)) {
      results.push({ type: 'stade', title: s.name, subtitle: cityName(s.cityId), href: `/stades/${s.slug}` })
    }
  }
  for (const tc of academyPrograms) {
    if (`${tc.title} ${tc.short}`.toLowerCase().includes(q)) {
      results.push({ type: 'formation', title: tc.title, subtitle: tc.audience, href: `/formation/${tc.slug}` })
    }
  }
  return results.slice(0, 30)
}

// FIF ID verification --------------------------------------------------
export interface VerifiedIdentity {
  fifId: string
  type: 'PLAYER' | 'AGENT' | 'CLUB' | 'REFEREE' | 'COACH'
  name: string
  status: string
  validUntil: string
  profileHref: string
}

export function verifyIdentity(rawId: string): VerifiedIdentity | null {
  const id = rawId.trim().toUpperCase()
  if (!id) return null

  const player = players.find((p) => p.fifId.toUpperCase() === id)
  if (player) {
    return { fifId: player.fifId, type: 'PLAYER', name: player.name, status: player.licenseStatus === 'Valide' ? 'Actif' : player.licenseStatus, validUntil: '2027-06-30', profileHref: `/joueurs/${player.slug}` }
  }

  const agent = agents.find((a) => a.fifId.toUpperCase() === id)
  if (agent) {
    return { fifId: agent.fifId, type: 'AGENT', name: agent.name, status: agent.status, validUntil: agent.validUntil, profileHref: '/officiels?role=agents' }
  }

  const clubMatch = id.match(/^FIF-CLUB-(\d+)$/)
  if (clubMatch) {
    const club = clubs[Number(clubMatch[1])]
    if (club) return { fifId: id, type: 'CLUB', name: club.name, status: 'Actif', validUntil: '2027-06-30', profileHref: `/clubs/${club.slug}` }
  }

  const refMatch = id.match(/^FIF-REF-(\d+)$/)
  if (refMatch) {
    // Uniquement un arbitre dont le FIF ID officiel est enregistré.
    const referee = referees.find((r) => r.fifId?.toUpperCase() === id)
    if (referee?.status) return { fifId: id, type: 'REFEREE', name: referee.name, status: referee.status, validUntil: '2027-06-30', profileHref: '/officiels?role=arbitres' }
  }

  return null
}

// ---------------------------------------------------------------------------
// FIF Fan Universe — niveaux, XP, badges, quiz, fan clubs, partenaires,
// chants, cartes numériques, récompenses et fil Fan Zone (catalogue de
// démonstration). L'état propre à chaque supporter — XP, badges obtenus,
// réponses aux quiz, pronostics, check-ins — vit côté client dans le
// navigateur (voir lib/fan.ts) : ce prototype ne dispose pas de compte
// utilisateur persistant côté serveur ni d'aucun système de paiement.
// ---------------------------------------------------------------------------
export const fanLevels: FanLevel[] = [
  { id: 'lvl-1', order: 1, name: 'Nouveau Fan', icon: '🟢', minXp: 0, perks: ['Carte Fan ID numérique', 'Quiz et pronostics'] },
  { id: 'lvl-2', order: 2, name: 'Supporter', icon: '⚪', minXp: 500, perks: ['Titre « Supporter » sur votre Fan ID'] },
  { id: 'lvl-3', order: 3, name: 'Passionné', icon: '🟠', minXp: 1500, perks: ['Titre « Passionné » sur votre Fan ID'] },
  { id: 'lvl-4', order: 4, name: '12e Homme', icon: '📣', minXp: 3500, perks: ['Titre « 12e Homme » sur votre Fan ID'] },
  { id: 'lvl-5', order: 5, name: 'Ultra Fan', icon: '🔥', minXp: 7000, perks: ['Titre « Ultra Fan » sur votre Fan ID'] },
  { id: 'lvl-6', order: 6, name: 'Légende', icon: '🏆', minXp: 12000, perks: ['Titre « Légende » sur votre Fan ID'] },
  { id: 'lvl-7', order: 7, name: 'Icône du Football Ivoirien', icon: '👑', minXp: 20000, perks: ['Titre « Icône » sur votre Fan ID'] },
]

export function levelForXp(xp: number): FanLevel {
  let current = fanLevels[0]
  for (const l of fanLevels) if (xp >= l.minXp) current = l
  return current
}
export function nextFanLevel(xp: number): FanLevel | null {
  const current = levelForXp(xp)
  return fanLevels.find((l) => l.order === current.order + 1) ?? null
}

export const xpActions: XpAction[] = [
  { id: 'xp-login', label: 'Connexion quotidienne', xp: 5 },
  { id: 'xp-article', label: 'Lire un article', xp: 5 },
  { id: 'xp-video', label: 'Regarder une vidéo', xp: 10 },
  { id: 'xp-quiz-play', label: 'Participer à un quiz', xp: 20 },
  { id: 'xp-quiz-win', label: 'Réussir un quiz', xp: 50 },
  { id: 'xp-pronostic', label: 'Faire un pronostic', xp: 20 },
  { id: 'xp-pronostic-win', label: 'Pronostic correct', xp: 100 },
  { id: 'xp-share', label: 'Partager un contenu officiel', xp: 10 },
  { id: 'xp-fanzone', label: 'Publier dans la Fan Zone', xp: 20 },
  { id: 'xp-checkin', label: 'Check-in Football Tour', xp: 40 },
  { id: 'xp-matchday', label: 'Activer le mode Matchday', xp: 100 },
  { id: 'xp-animation', label: 'Participer à une animation officielle', xp: 200 },
]

export const fanBadges: FanBadge[] = [
  { id: 'b-1', slug: 'premier-match', category: 'Supporter', name: 'Premier Match', icon: '🎟️', description: 'A suivi son premier match des Éléphants sur la plateforme.', xpReward: 20 },
  { id: 'b-2', slug: 'premier-stade', category: 'Supporter', name: 'Premier Stade', icon: '🏟️', description: 'A fait son premier check-in Football Tour.', xpReward: 40 },
  { id: 'b-3', slug: '10-matchs', category: 'Supporter', name: '10 matchs suivis', icon: '⚽', description: 'A suivi 10 matchs.', xpReward: 50 },
  { id: 'b-4', slug: '50-matchs', category: 'Supporter', name: '50 matchs suivis', icon: '⚽', description: 'A suivi 50 matchs.', xpReward: 150 },
  { id: 'b-5', slug: '100-matchs', category: 'Supporter', name: '100 matchs suivis', icon: '⚽', description: 'A suivi 100 matchs.', xpReward: 300 },
  { id: 'b-6', slug: 'fan-fidele', category: 'Supporter', name: 'Fan fidèle', icon: '🔥', description: 'Connecté régulièrement sur la plateforme.', xpReward: 100 },
  { id: 'b-7', slug: 'quiz-master', category: 'Supporter', name: 'Quiz Master', icon: '🧠', description: 'A réussi 20 quiz.', xpReward: 150 },
  { id: 'b-8', slug: 'pronostiqueur', category: 'Supporter', name: 'Pronostiqueur', icon: '🏆', description: 'A fait 20 pronostics.', xpReward: 100 },
  { id: 'b-9', slug: 'chant-du-stade', category: 'Supporter', name: 'Chant du stade', icon: '🎤', description: 'A consulté un chant officiel.', xpReward: 30 },
  { id: 'b-10', slug: 'photographe-fan-zone', category: 'Supporter', name: 'Photographe Fan Zone', icon: '📸', description: 'A publié un contenu en Fan Zone.', xpReward: 40 },
  { id: 'b-11', slug: 'champion-afrique', category: 'Historique', name: 'Champion d’Afrique', icon: '🏆', description: 'A célébré un titre continental des Éléphants sur la plateforme.', xpReward: 200 },
  { id: 'b-12', slug: 'fan-premiere-heure', category: 'Historique', name: 'Fan de la première heure', icon: '⏳', description: 'Fan ID créé dès le lancement de la plateforme.', xpReward: 100 },
  { id: 'b-13', slug: 'toujours-present', category: 'Historique', name: 'Toujours présent', icon: '📅', description: 'Participation régulière sur une saison complète.', xpReward: 150 },
  { id: 'b-14', slug: 'route-des-elephants', category: 'Historique', name: 'Route des Éléphants', icon: '🗺️', description: 'A visité plusieurs stades du Football Tour.', xpReward: 200 },
  { id: 'b-15', slug: 'ambassadeur', category: 'Social', name: 'Ambassadeur', icon: '🤝', description: 'Participation positive et régulière à la communauté.', xpReward: 100 },
  { id: 'b-16', slug: 'createur', category: 'Social', name: 'Créateur', icon: '🎨', description: 'Contenus créatifs publiés en Fan Zone.', xpReward: 100 },
  { id: 'b-17', slug: 'reporter-fan', category: 'Social', name: 'Reporter Fan', icon: '📰', description: 'Statut Fan Reporter obtenu.', xpReward: 150 },
  { id: 'b-18', slug: 'voix-du-stade', category: 'Social', name: 'Voix du Stade', icon: '📣', description: 'Participation aux animations officielles.', xpReward: 100 },
  { id: 'b-19', slug: 'supporter-annee', category: 'Saison', name: 'Supporter de l’année', icon: '🏅', description: 'Distinction de fin de saison.', xpReward: 500 },
  { id: 'b-20', slug: '3-ans-de-passion', category: 'Saison', name: '3 ans de passion', icon: '🎉', description: 'Supporter FIF depuis 3 ans.', xpReward: 200 },
]

function quizFromStadiums(): QuizQuestion[] {
  const known = stadiums.filter((s): s is typeof s & { capacity: number } => typeof s.capacity === 'number')
  return known.map((s, i) => {
    const distractors = [15000, 25000, 30000, 33000, 45000, 50000, 60000, 20000, 40000].filter((c) => c !== s.capacity)
    const values = rng.shuffle([s.capacity, ...rng.pickN(distractors, 3)])
    return {
      id: `q-stade-${i}`,
      category: 'Stades' as const,
      difficulty: rng.pick(['Débutant', 'Amateur', 'Passionné'] as const),
      question: `Quelle est la capacité d’accueil du ${s.name} ?`,
      choices: values.map((v) => `${v.toLocaleString('fr-FR')} places`),
      answerIndex: values.indexOf(s.capacity),
      explanation: `Le ${s.name} peut accueillir ${s.capacity.toLocaleString('fr-FR')} spectateurs.`,
    }
  })
}

function quizFromCompetitions(): QuizQuestion[] {
  const allFormats = [...new Set(competitions.map((c) => c.format))]
  return competitions.map((comp, i) => {
    const pool = allFormats.filter((f) => f !== comp.format)
    const distractors = rng.pickN(pool, Math.min(3, pool.length))
    const values = rng.shuffle([comp.format, ...distractors])
    return {
      id: `q-comp-${i}`,
      category: 'Clubs' as const,
      difficulty: 'Amateur' as const,
      question: `Quel est le format de la compétition « ${comp.name} » ?`,
      choices: values,
      answerIndex: values.indexOf(comp.format),
      explanation: `${comp.name} se joue sous le format : ${comp.format}.`,
    }
  })
}

const realFactQuestions: QuizQuestion[] = [
  { id: 'q-real-1', category: 'Éléphants', difficulty: 'Débutant', question: 'En quelle année les Éléphants ont-ils remporté leur premier titre de Champion d’Afrique des Nations ?', choices: ['1984', '1992', '2006', '2012'], answerIndex: 1, explanation: 'La Côte d’Ivoire a remporté sa première CAN en 1992.' },
  { id: 'q-real-2', category: 'Éléphants', difficulty: 'Débutant', question: 'En quelle année les Éléphants ont-ils remporté la CAN organisée sur leur propre sol ?', choices: ['2015', '2021', '2024', '2026'], answerIndex: 2, explanation: 'La Côte d’Ivoire a remporté la CAN 2024, qu’elle organisait elle-même.' },
  { id: 'q-real-3', category: 'Éléphants', difficulty: 'Débutant', question: 'Quel est le surnom de l’équipe nationale masculine de Côte d’Ivoire ?', choices: ['Les Lions', 'Les Éléphants', 'Les Aigles', 'Les Panthères'], answerIndex: 1, explanation: 'L’équipe nationale masculine est surnommée « Les Éléphants ».' },
  { id: 'q-real-4', category: 'Éléphants', difficulty: 'Débutant', question: 'Quelle est la capitale politique de la Côte d’Ivoire ?', choices: ['Abidjan', 'Bouaké', 'Yamoussoukro', 'San-Pédro'], answerIndex: 2, explanation: 'Yamoussoukro est la capitale politique ; Abidjan est la capitale économique.' },
  { id: 'q-real-5', category: 'Éléphants', difficulty: 'Débutant', question: 'Quelles sont, dans l’ordre depuis la hampe, les couleurs du drapeau ivoirien ?', choices: ['Vert, blanc, orange', 'Orange, blanc, vert', 'Blanc, orange, vert', 'Orange, vert, blanc'], answerIndex: 1, explanation: 'Le drapeau de la Côte d’Ivoire est orange, blanc, vert.' },
]

export const quizQuestions: QuizQuestion[] = [
  ...realFactQuestions,
  ...quizFromStadiums(),
  ...quizFromCompetitions(),
]

// Associations de supporters : uniquement celles reconnues par la FIF
// (aucune n'est publiée à ce jour — aucun nom ni effectif inventé).
export const fanClubs: FanClubAssociation[] = []

// Avantages partenaires : uniquement des partenariats officiels annoncés par
// la FIF (aucun à ce jour — aucune enseigne ni remise inventée).
export const partnerOffers: PartnerOffer[] = []

// Chants : uniquement des chants documentés (aucun titre ni origine inventés).
export const chants: ChantEntry[] = [
  { id: 'ch-0', slug: 'l-abidjanaise', title: 'L’Abidjanaise', category: 'Éléphants', origin: 'Hymne national de la Côte d’Ivoire, adopté en 1960', occasion: 'Avant chaque match des sélections nationales', lyricsAvailable: false },
]

export const digitalCards: DigitalCard[] = [
  ...nationalTeams.filter((t) => t.achievements.length > 0).map((t, i) => ({
    id: `dc-team-${i}`, slug: `${slugify(t.name)}-carte-${i}`, collection: 'Éléphants' as const, name: t.name,
    rarity: 'Rare' as const, unlockedBy: 'Suivre 10 matchs de cette sélection', description: `Carte collector de la sélection ${t.name}.`,
  })),
  ...stadiums.map((s, i) => ({
    id: `dc-stade-${i}`, slug: `${slugify(s.name)}-carte-${i}`, collection: 'Stades' as const, name: s.name,
    rarity: 'Commune' as const, unlockedBy: `Check-in au ${s.name}`, description: `Carte du ${s.name}${s.capacity ? `, ${s.capacity.toLocaleString('fr-FR')} places` : ''}.`,
  })),
  ...rng.pickN(clubs.filter((c) => c.achievements.some((a) => a.result === 'Champion')), 8).map((c, i) => ({
    id: `dc-club-${i}`, slug: `${slugify(c.name)}-carte-${i}`, collection: 'Trophées' as const, name: c.name,
    rarity: 'Légendaire' as const, unlockedBy: 'Quiz Expert Foot réussi', description: `Carte trophée du club ${c.name}.`,
  })),
]

const rewardCatalog: { category: RewardEntry['category']; title: string; description: string; xpCost: number; minLevelOrder: number }[] = [
  { category: 'Digital', title: 'Cadre de profil Éléphants', description: 'Un cadre exclusif pour votre Fan ID.', xpCost: 200, minLevelOrder: 1 },
  { category: 'Digital', title: 'Fond d’écran CAN 2024', description: 'Fond d’écran officiel de la victoire 2024.', xpCost: 150, minLevelOrder: 1 },
  { category: 'Digital', title: 'Carte joueur exclusive', description: 'Carte numérique rare à collectionner.', xpCost: 500, minLevelOrder: 2 },
  { category: 'Expériences', title: 'Visite d’un centre d’entraînement', description: 'Accès à une visite guidée, sous réserve de disponibilité.', xpCost: 3000, minLevelOrder: 4 },
  { category: 'Expériences', title: 'Accès à une séance ouverte', description: 'Assistez à un entraînement ouvert au public.', xpCost: 2500, minLevelOrder: 4 },
  { category: 'Expériences', title: 'Visite de stade', description: 'Visite guidée des coulisses d’un stade partenaire.', xpCost: 1500, minLevelOrder: 3 },
  { category: 'Produits', title: 'Écharpe FIF', description: 'Écharpe aux couleurs de la Côte d’Ivoire.', xpCost: 800, minLevelOrder: 2 },
  { category: 'Produits', title: 'Casquette FIF', description: 'Casquette officielle FIF Digital.', xpCost: 600, minLevelOrder: 2 },
  { category: 'Produits', title: 'Ballon collector', description: 'Ballon collector édition supporter.', xpCost: 1200, minLevelOrder: 3 },
  { category: 'Billetterie', title: 'Accès anticipé billetterie', description: '24h d’avance sur la mise en vente.', xpCost: 400, minLevelOrder: 2 },
  { category: 'Billetterie', title: 'Place zone supporters', description: 'Place en tribune dédiée aux supporters actifs.', xpCost: 2000, minLevelOrder: 3 },
]
export const rewards: RewardEntry[] = rewardCatalog.map((r, i) => ({ id: `rw-${i}`, slug: `${slugify(r.title)}-${i}`, ...r }))

// Fan Zone : uniquement les publications réelles des supporters (aucune
// publication ni auteur inventé).
export const fanZonePosts: FanZonePost[] = []

export function getFanClub(slug: string) { return fanClubs.find((f) => f.slug === slug) }

export interface LeaderboardEntry { pseudo: string; cityId: string; xp: number; accuracyPct: number }
// Classement : uniquement les supporters réels inscrits (aucun pseudo inventé).
export const mockFanLeaderboard: LeaderboardEntry[] = []
