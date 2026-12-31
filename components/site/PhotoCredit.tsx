import { photoCredits } from '@/lib/data/photo-credits'

/** Mention d'auteur exigée par les licences libres (Creative Commons). */
export function PhotoCredit({ slug }: { slug: string }) {
  const c = photoCredits[slug]
  if (!c) return null
  if (!c.license) return <small className="photo-credit">Photo : {c.author}</small>
  return (
    <small className="photo-credit">
      Photo : <a href={c.source} target="_blank" rel="noopener noreferrer">{c.author}</a>, <a href={c.licenseUrl} target="_blank" rel="license noopener noreferrer">{c.license}</a>
    </small>
  )
}
