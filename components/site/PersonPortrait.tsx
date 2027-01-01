// Civilités et grades écartés pour que les initiales restent celles du nom.
const TITLES = /^(colonel|général|commandant|capitaine|me|dr|pr|m|mme)\.?\s+/i

function initials(name: string) {
  const words = name.replace(TITLES, '').split(/[\s-]+/).filter(Boolean)
  return [words[0], words.length > 1 ? words[words.length - 1] : ''].map((w) => w?.[0] ?? '').join('').toLocaleUpperCase('fr')
}

/**
 * Initiales sur le disque du site : tient lieu de photo pour une personne
 * réelle (dirigeant, entraîneur, arbitre, agent) dont nous n'avons pas de portrait.
 */
export function PersonPortrait({ seed, size = 96 }: { seed: string; size?: number }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`Portrait : ${seed}`} style={{ display: 'block', flexShrink: 0, height: size, width: size }}>
      <circle cx="100" cy="100" r="95" fill="#fff" stroke="var(--fif-green-600)" strokeWidth="8" />
      <circle cx="100" cy="100" r="82" fill="var(--fif-orange)" />
      <text x="100" y="103" textAnchor="middle" dominantBaseline="central" fontSize="54" fontWeight={900} fill="var(--fif-green-950)" style={{ fontFamily: 'var(--font-display)', fontStretch: '125%' }}>{initials(seed)}</text>
    </svg>
  )
}
