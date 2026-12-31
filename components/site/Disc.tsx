import type { ReactNode } from 'react'

// Éléphants dont la photo est détourée, en deux tailles :
// public/players/elephants/hero/<slug>.webp (760 px) et tile/<slug>.webp (400 px).
export const CUTOUTS: Record<string, string> = {
  'franck-kessie': 'Franck Kessié', 'abdoul-ouattara': 'Abdoul Ouattara', 'abdoulaye-kante': 'Abdoulaye Kanté', 'alban-lafont': 'Alban Lafont',
  'amad-diallo': 'Amad Diallo', 'bazoumana-toure': 'Bazoumana Touré', 'christ-inao-oulai': 'Christ Inao Oulaï', 'elye-wahi': 'Elye Wahi',
  'emmanuel-agbadou': 'Emmanuel Agbadou', 'evan-ndicka': 'Evan Ndicka', 'hassane-kamara': 'Hassane Kamara', 'ibrahim-sangare': 'Ibrahim Sangaré',
  'kassoum-ouattara': 'Kassoum Ouattara', 'luck-zogbe': 'Luck Zogbé', 'malick-yalcouye': 'Malick Yalcouyé', 'martial-godo': 'Martial Godo',
  'mohamed-kone': 'Mohamed Koné', 'nicolas-pepe': 'Nicolas Pépé', 'oumar-diakite': 'Oumar Diakité', 'oumar-solet': 'Oumar Solet',
  'ousmane-diomande': 'Ousmane Diomandé', 'patrick-zabi': 'Patrick Zabi', 'yahia-fofana': 'Yahia Fofana', 'yan-diomande': 'Yan Diomandé',
  'yaya-kader-fofana': 'Yaya Kader Fofana',
}

export const cutout = (slug: string, size: 'hero' | 'tile' = 'hero') => `/players/elephants/${size}/${slug}.webp`
export const surname = (name: string) => name.split(' ').at(-1)!

/** Maillot dessiné, pour les joueurs dont aucune photo utilisable n'est disponible. */
export function Shirt({ label, number, colors = ['#f77f00', '#087443'], ink = '#fff', viewBox = '-60 -190 880 880' }: {
  label?: string; number?: number; colors?: string[]; ink?: string; viewBox?: string
}) {
  const [body, trim = '#fff'] = colors
  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <path d="M268 150 C320 182 440 182 492 150 L610 196 C660 218 690 300 716 420 L600 462 L574 392 L580 760 L180 760 L186 392 L160 462 L44 420 C70 300 100 218 150 196 Z" fill={body} stroke="#fff" strokeWidth="14" strokeLinejoin="round" />
      <path d="M268 150 C320 182 440 182 492 150 L506 156 C446 206 314 206 254 156 Z" fill={trim} />
      <path d="M44 420 L50 394 L168 436 L160 462 Z M716 420 L710 394 L592 436 L600 462 Z" fill={trim} />
      <path d="M186 392 L180 760 L206 760 L200 330 Z M574 392 L580 760 L554 760 L560 330 Z" fill="#000" opacity=".14" />
      {label && <text x="380" y="330" textAnchor="middle" fontSize={Math.min(80, 500 / label.length)} fontWeight={900} fill={ink} letterSpacing="2">{label.toLocaleUpperCase('fr')}</text>}
      {number !== undefined && <text x="380" y="520" textAnchor="middle" fontSize="260" fontWeight={900} fill={ink}>{number}</text>}
    </svg>
  )
}

/** Disque orange cerclé de vert, motif commun du site. Avec `slug`, l'Éléphant détouré en sort. */
export function Disc({ slug, size = 'tile', light = false, children }: { slug?: string; size?: 'hero' | 'tile'; light?: boolean; children?: ReactNode }) {
  return (
    <span className={light ? 'disc is-light' : 'disc'}>
      <span className="disc-clip">
        {slug ? <img src={cutout(slug, size)} alt="" width={400} height={400} loading={size === 'tile' ? 'lazy' : undefined} /> : children}
      </span>
    </span>
  )
}
