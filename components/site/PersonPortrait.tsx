/**
 * Silhouette sur le disque du site : tient lieu de photo pour une personne
 * réelle (dirigeant, entraîneur, arbitre, agent) dont nous n'avons pas de portrait.
 */
export function PersonPortrait({ seed, size = 96 }: { seed: string; size?: number }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`Portrait — ${seed}`} style={{ display: 'block', flexShrink: 0, height: size, width: size }}>
      <circle cx="100" cy="100" r="95" fill="#fff" stroke="var(--fif-green-600)" strokeWidth="8" />
      <circle cx="100" cy="100" r="82" fill="var(--fif-orange)" />
      <circle cx="100" cy="80" r="28" fill="var(--fif-green-950)" />
      <path d="M46 161.7 C48 132 70 116 100 116 C130 116 152 132 154 161.7 A82 82 0 0 1 46 161.7 Z" fill="var(--fif-green-950)" />
    </svg>
  )
}
