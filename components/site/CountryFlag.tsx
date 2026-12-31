// Drapeaux en images (flag-icons, licence MIT) : Windows affiche les drapeaux
// emoji sous forme de lettres (« CI », « GH »).
// Un pays ajouté ici doit avoir son fichier dans public/flags/<code>.svg.
const CODES: Record<string, string> = {
  'Afrique du Sud': 'za', Algérie: 'dz', Angola: 'ao', Bénin: 'bj', Botswana: 'bw', 'Burkina Faso': 'bf', Burundi: 'bi',
  Cameroun: 'cm', 'Cap-Vert': 'cv', Centrafrique: 'cf', Comores: 'km', Congo: 'cg', 'Côte d’Ivoire': 'ci', Djibouti: 'dj',
  Égypte: 'eg', Érythrée: 'er', Eswatini: 'sz', Éthiopie: 'et', Gabon: 'ga', Gambie: 'gm', Ghana: 'gh', Guinée: 'gn',
  'Guinée-Bissau': 'gw', 'Guinée équatoriale': 'gq', Kenya: 'ke', Lesotho: 'ls', Liberia: 'lr', Libye: 'ly', Madagascar: 'mg',
  Malawi: 'mw', Mali: 'ml', Maroc: 'ma', Maurice: 'mu', Mauritanie: 'mr', Mozambique: 'mz', Namibie: 'na', Niger: 'ne',
  Nigeria: 'ng', Ouganda: 'ug', 'RD Congo': 'cd', Rwanda: 'rw', 'Sao Tomé-et-Principe': 'st', Sénégal: 'sn', Seychelles: 'sc',
  'Sierra Leone': 'sl', Somalie: 'so', Soudan: 'sd', 'Soudan du Sud': 'ss', Tanzanie: 'tz', Tchad: 'td', Togo: 'tg',
  Tunisie: 'tn', Zambie: 'zm', Zimbabwe: 'zw',
  Angleterre: 'gb-eng', 'Arabie saoudite': 'sa', Autriche: 'at', Belgique: 'be', Espagne: 'es', France: 'fr', Grèce: 'gr',
  Irlande: 'ie', Italie: 'it', Jamaïque: 'jm', Ouzbékistan: 'uz', Portugal: 'pt', Turquie: 'tr',
}

export const hasFlag = (country: string) => country.replace("'", '’') in CODES

/** Drapeau rond, décoratif : le nom du pays est toujours écrit à côté. */
export function CountryFlag({ country, size = 20 }: { country: string; size?: number | string }) {
  const code = CODES[country.replace("'", '’')]
  if (!code) return <span className="country-flag country-flag-text" style={{ height: size, width: size }} aria-hidden>{country.slice(0, 3).toUpperCase()}</span>
  return <img className="country-flag" src={`/flags/${code}.svg`} alt="" width={20} height={20} style={{ height: size, width: size }} />
}
