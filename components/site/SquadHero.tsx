'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { elephantsCallUp } from '@/lib/data/mock'
import { CUTOUTS, Shirt, cutout, surname } from '@/components/site/Disc'
import { PhotoCredit } from '@/components/site/PhotoCredit'

const DELAY = 4600

const SLOGAN = ['La fierté', 'd’une nation,', 'la passion', 'd’un peuple.']
// Rang de chaque lettre dans le slogan entier : il décale l'entrée puis l'onde du drapeau.
const sloganStart = SLOGAN.map((_, i) => SLOGAN.slice(0, i).join('').length)

// Le défilé commence par Franck Kessié et répartit les maillots entre les photos.
const withPhoto = elephantsCallUp.filter((p) => CUTOUTS[p.slug])
const withShirt = elephantsCallUp.filter((p) => !CUTOUTS[p.slug])
const start = Math.max(0, withPhoto.findIndex((p) => p.slug === 'franck-kessie'))
const photos = [...withPhoto.slice(start), ...withPhoto.slice(0, start)]
const every = Math.max(1, Math.floor(photos.length / (withShirt.length || 1)))
const squad = [...photos.flatMap((p, i) => ((i + 1) % every === 0 && withShirt[(i + 1) / every - 1] ? [p, withShirt[(i + 1) / every - 1]] : [p])), ...withShirt.slice(Math.floor(photos.length / every))]

// Places visibles de l'anneau : 0 au premier plan, ±1 derrière, ±2 invisibles, prêtes à entrer.
const SLOTS = [-2, -1, 0, 1, 2]

/**
 * Grand visuel d'accueil : les convoqués des Éléphants forment un anneau qui
 * tourne devant un grand disque orange ; chacun passe au premier plan à son tour.
 * On peut aussi toucher un coéquipier, faire glisser ou utiliser les boutons.
 * Pas de défilement automatique si la personne préfère moins d'animations ou
 * économise ses données.
 */
export function SquadHero() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const dragX = useRef(0)
  const player = squad[index]
  const go = (step: number) => setIndex((i) => (i + step + squad.length) % squad.length)

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !conn?.saveData)
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => go(1), DELAY)
    return () => clearTimeout(timer)
  }, [index, playing])

  if (!player) return null
  const name = surname(player.name)

  return (
    <section className="sq-hero" data-paused={!playing} aria-labelledby="hero-title">
      <div className="sq-copy">
        <h1 id="hero-title" className="sq-title">
          <span className="sr-only">{SLOGAN.join(' ')}</span>
          {SLOGAN.map((line, l) => (
            <span key={line} className="sq-line" aria-hidden="true">
              {[...line].map((ch, i) => <span key={i} style={{ '--i': sloganStart[l] + i } as CSSProperties}>{ch}</span>)}
            </span>
          ))}
        </h1>
        <p>Éléphants, championnats, clubs et supporters : suivez tout le football ivoirien, en direct et au quotidien.</p>
        <div className="sq-actions">
          <Link className="button button-secondary" href="/equipes-nationales/elephants">Découvrir les Éléphants</Link>
          <Link className="button button-ghost" href="/matches">Prochains matchs</Link>
        </div>
      </div>

      <div
        className="sq-stage"
        onPointerDown={(e) => { dragX.current = e.clientX }}
        onPointerUp={(e) => {
          const dx = e.clientX - dragX.current
          if (Math.abs(dx) > 40) return go(dx < 0 ? 1 : -1)
          if ((e.target as Element).closest('.sq-panel')) return
          // Simple toucher : les coéquipiers dépassent de chaque côté du joueur en vedette.
          const box = e.currentTarget.querySelector("[data-slot='0']")!.getBoundingClientRect()
          const x = (e.clientX - box.left) / box.width
          if (x < .25) go(-1)
          else if (x > .75) go(1)
        }}
      >
        <div className="sq-disc" />
        <span key={player.slug} className="sq-name" style={{ '--n': Math.max(name.length, 5) } as CSSProperties} aria-hidden="true">{name.toLocaleUpperCase('fr')}</span>
        {SLOTS.map((slot) => {
          const p = squad[(index + slot + squad.length) % squad.length]
          return (
            <div key={p.slug} className="sq-player" data-slot={slot} aria-hidden="true">
              <div>
                {CUTOUTS[p.slug] ? <img src={cutout(p.slug)} alt="" width={760} height={760} draggable={false} fetchPriority={slot ? 'low' : 'high'} /> : <Shirt label={surname(p.name)} />}
              </div>
            </div>
          )
        })}

        <div className="sq-panel">
          <div className="sq-who">
            <strong>{player.name}</strong>
            <span>{player.position}</span>
            <span>{player.club}</span>
            <Link href={`/equipes-nationales/elephants/${player.slug}`}>Voir sa fiche</Link>
          </div>
          <div className="sq-controls" role="group" aria-label="Défilé des joueurs convoqués">
            <button type="button" onClick={() => go(-1)} aria-label="Joueur précédent"><ChevronLeft aria-hidden /></button>
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Mettre le défilé en pause' : 'Lancer le défilé'}>{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</button>
            <button type="button" onClick={() => go(1)} aria-label="Joueur suivant"><ChevronRight aria-hidden /></button>
          </div>
          <PhotoCredit slug={player.slug} />
        </div>
      </div>
    </section>
  )
}
