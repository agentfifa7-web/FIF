'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { CUTOUTS, Disc } from './Disc'
import { PhotoCredit } from './PhotoCredit'

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Fil d’Ariane">
      <Link href="/">Accueil</Link>
      {items.map((item, i) => (
        <span key={i}>
          <ChevronRight />
          {item.href ? <Link href={item.href}>{item.label}</Link> : <b>{item.label}</b>}
        </span>
      ))}
    </nav>
  )
}

const ELEPHANTS = Object.keys(CUTOUTS)

// Chaque page garde toujours le même joueur, tiré de son titre.
function playerFor(title: string) {
  let h = 0
  for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) >>> 0
  return ELEPHANTS[h % ELEPHANTS.length]
}

/** Photos fournies par la page (président, supporters…), en rond dans le disque. */
function HeroPhotos({ photos }: { photos: string[] }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (photos.length <= 1) return
    const id = setInterval(() => setIndex((i) => (i + 1) % photos.length), 6000)
    return () => clearInterval(id)
  }, [photos.length])
  return (
    <Disc>
      {photos.map((src, i) => (
        <span key={src} className={i === index ? 'disc-slide is-active' : 'disc-slide'} style={{ backgroundImage: `url(${src})` }} />
      ))}
    </Disc>
  )
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  meta,
  images,
  noPhotos = false,
  visual,
  actions,
}: {
  eyebrow?: React.ReactNode
  title: string
  subtitle?: string
  breadcrumb?: { label: string; href?: string }[]
  meta?: { label: string; value: string }[]
  /** Conservé pour compatibilité : l'en-tête est désormais toujours clair. */
  tone?: 'forest' | 'cream'
  images?: string[]
  imageFit?: 'cover' | 'side'
  noPhotos?: boolean
  /** Remplace l'Éléphant du disque (joueur de la fiche, écusson…) ; visible aussi sur téléphone. */
  visual?: React.ReactNode
  actions?: React.ReactNode
}) {
  const player = playerFor(title)
  // Le mot le plus long fixe la taille du titre : il ne déborde jamais.
  const longest = Math.max(...title.split(/[\s-]/).map((w) => w.length), 7)
  return (
    <section className={`page-hero${visual ? ' has-visual' : noPhotos ? ' no-media' : ''}`}>
      <div className="page-hero-inner">
        <div className="page-hero-content">
          {breadcrumb && <Breadcrumb items={breadcrumb} />}
          {eyebrow && (
            <p className="eyebrow">
              <span /> {eyebrow}
            </p>
          )}
          <h1 style={{ ['--w' as string]: longest }}>{title}</h1>
          {subtitle && <p className="page-hero-sub">{subtitle}</p>}
          {actions && <div className="page-hero-actions">{actions}</div>}
          {meta && meta.length > 0 && (
            <div className="page-hero-meta">
              {meta.map((m) => (
                <div key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {visual ? <div className="page-hero-visual">{visual}</div> : !noPhotos && (
          <div className="page-hero-visual">
            {images?.length ? <HeroPhotos photos={images} /> : (
              <>
                <Disc slug={player} size="hero" />
                <p><b>{CUTOUTS[player]}</b> <PhotoCredit slug={player} /></p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
