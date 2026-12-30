'use client'

import Link from 'next/link'
import { Barlow_Condensed } from 'next/font/google'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { elephantsCallUp } from '@/lib/data/mock'
import { PhotoCredit } from '@/components/site/PhotoCredit'

// Lettrage de maillot : utilisé uniquement pour le nom géant et le flocage.
const shirtFont = Barlow_Condensed({ subsets: ['latin'], weight: '800', display: 'swap' })

// Joueurs dont la photo a été détourée (public/players/elephants/hero/<slug>.webp).
// Les autres convoqués apparaissent avec un maillot floqué à leur nom.
const CUTOUTS = new Set([
  'franck-kessie', 'abdoul-ouattara', 'abdoulaye-kante', 'alban-lafont', 'amad-diallo', 'bazoumana-toure', 'christ-inao-oulai',
  'elye-wahi', 'emmanuel-agbadou', 'evan-ndicka', 'hassane-kamara', 'ibrahim-sangare', 'kassoum-ouattara', 'luck-zogbe',
  'malick-yalcouye', 'mohamed-kone', 'nicolas-pepe', 'oumar-diakite', 'oumar-solet', 'ousmane-diomande', 'patrick-zabi',
  'yahia-fofana', 'yan-diomande',
])
const DELAY = 4600

const SLOGAN = ['La fierté', 'd’une nation,', 'la passion', 'd’un peuple.']
// Rang de chaque lettre dans le slogan entier : il décale l'entrée puis l'onde du drapeau.
const sloganStart = SLOGAN.map((_, i) => SLOGAN.slice(0, i).join('').length)

// Le défilé commence par Franck Kessié et répartit les maillots entre les photos.
const withPhoto = elephantsCallUp.filter((p) => CUTOUTS.has(p.slug))
const withShirt = elephantsCallUp.filter((p) => !CUTOUTS.has(p.slug))
const start = Math.max(0, withPhoto.findIndex((p) => p.slug === 'franck-kessie'))
const photos = [...withPhoto.slice(start), ...withPhoto.slice(0, start)]
const every = Math.max(1, Math.floor(photos.length / (withShirt.length || 1)))
const squad = [...photos.flatMap((p, i) => ((i + 1) % every === 0 && withShirt[(i + 1) / every - 1] ? [p, withShirt[(i + 1) / every - 1]] : [p])), ...withShirt.slice(Math.floor(photos.length / every))]

const cutout = (slug: string) => `/players/elephants/hero/${slug}.webp`
const surname = (name: string) => name.split(' ').at(-1)!

function Shirt({ name }: { name: string }) {
  return (
    <svg viewBox="0 -70 760 760" className={shirtFont.className}>
      <path d="M268 150 C320 182 440 182 492 150 L610 196 C660 218 690 300 716 420 L600 462 L574 392 L580 760 L180 760 L186 392 L160 462 L44 420 C70 300 100 218 150 196 Z" fill="#f77f00" />
      <path d="M268 150 C320 182 440 182 492 150 L506 156 C446 206 314 206 254 156 Z" fill="#087443" />
      <path d="M44 420 L50 394 L168 436 L160 462 Z M716 420 L710 394 L592 436 L600 462 Z" fill="#087443" />
      <path d="M186 392 L180 760 L206 760 L200 330 Z M574 392 L580 760 L554 760 L560 330 Z" fill="#d96a00" />
      <text x="380" y="330" textAnchor="middle" fontSize={Math.min(96, 700 / name.length)} fill="#fff" letterSpacing="2">{name.toLocaleUpperCase('fr')}</text>
    </svg>
  )
}

// Places visibles de l'anneau : 0 au premier plan, ±1 derrière, ±2 cachées par les bandes du drapeau.
const SLOTS = [-2, -1, 0, 1, 2]

/**
 * Grand visuel d'accueil : les convoqués des Éléphants forment un anneau qui
 * tourne devant le drapeau ivoirien ; chacun passe au premier plan à son tour.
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
        <h1 id="hero-title" className={`sq-title ${shirtFont.className}`}>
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
          // Simple toucher : les coéquipiers en retrait sont aux deux bords de la bande blanche.
          const box = e.currentTarget.getBoundingClientRect()
          const x = (e.clientX - box.left) / box.width
          if (x < .16) go(-1)
          else if (x > .54 && x < .66) go(1)
        }}
      >
        <div className="sq-door" />
        <span key={player.slug} className={`sq-name ${shirtFont.className}`} style={{ '--n': Math.max(name.length, 5) } as CSSProperties} aria-hidden="true">{name.toLocaleUpperCase('fr')}</span>
        {SLOTS.map((slot) => {
          const p = squad[(index + slot + squad.length) % squad.length]
          return (
            <div key={p.slug} className="sq-player" data-slot={slot} aria-hidden="true">
              <div>
                {CUTOUTS.has(p.slug) ? <img src={cutout(p.slug)} alt="" width={760} height={760} draggable={false} fetchPriority={slot ? 'low' : 'high'} /> : <Shirt name={surname(p.name)} />}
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
