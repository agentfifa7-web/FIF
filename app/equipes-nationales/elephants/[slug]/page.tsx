import { CountryFlag } from '@/components/site/CountryFlag'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Award, Flag, Trophy } from 'lucide-react'
import { elephantsCallUp, getElephantsPlayer, KEY_ATTRS_BY_POSITION } from '@/lib/data/mock'
import { PageHero } from '@/components/site/PageHero'
import { ElephantDisc } from '@/components/site/cards'
import { PhotoCredit } from '@/components/site/PhotoCredit'
import { StarRating, PositionChips, AttributePanel } from '@/components/site/PlayerAttributes'
import { PlayerRadar } from '@/components/site/PlayerRadar'
import { radarAxesFor } from '@/lib/attributes'
import { age, formatDate } from '@/lib/format'
import { loadCms } from '@/lib/cms/server'

export async function generateStaticParams() {
  await loadCms()
  return elephantsCallUp.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  await loadCms()
  const { slug } = await params
  const player = getElephantsPlayer(slug)
  return { title: player ? `${player.name} — Éléphants — FIF` : 'Joueur' }
}

export default async function ElephantsPlayerPage({ params }: { params: Promise<{ slug: string }> }) {
  await loadCms()
  const { slug } = await params
  const player = getElephantsPlayer(slug)
  if (!player) notFound()
  const keyAttrs = KEY_ATTRS_BY_POSITION[player.position] ?? []
  const radarAxes = radarAxesFor(player.attributes)

  return (
    <main>
      <PageHero
        eyebrow={<>{player.position} · <CountryFlag country={player.country} size={16} /> {player.club} ({player.country})</>}
        title={player.name}
        breadcrumb={[{ label: 'Équipes nationales', href: '/equipes-nationales' }, { label: 'Éléphants', href: '/equipes-nationales/elephants' }, { label: player.name }]}
        meta={[
          { value: String(age(player.birthdate)), label: 'Âge' },
          { value: formatDate(player.birthdate), label: 'Né le' },
          { value: player.club, label: 'Club' },
          { value: player.country, label: 'Championnat' },
        ]}
        visual={
          <>
            <ElephantDisc player={player} size="hero" />
            <video className="disc-flag" src="/flags/cote-divoire-flottant-icone.mp4" autoPlay muted loop playsInline aria-hidden="true" />
            <p><PhotoCredit slug={player.slug} /></p>
          </>
        }
      />

      {player.note && (
        <section className="page-section tight" style={{ paddingBottom: 0 }}>
          <p className="status-flag pending" style={{ display: 'inline-block' }}>{player.note}</p>
        </section>
      )}

      <section className="page-section tight">
        <p className="section-tag">Informations générales et statuts</p>
        <div className="card-grid cols-2" style={{ marginTop: 16 }}>
          <div className="dashboard-panel" style={{ borderTop: '3px solid var(--orange)', margin: 0 }}>
            <h3>Évaluation (estimation)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <StarRating count={player.currentAbilityStars} label="Niveau actuel" />
              <StarRating count={player.potentialAbilityStars} label="Potentiel" />
            </div>
            <p className="lede" style={{ fontSize: 12, marginTop: 14 }}>Estimation relative à l’ensemble des 25 Éléphants sélectionnés.</p>
          </div>
          <div className="dashboard-panel" style={{ borderTop: '3px solid var(--green)', margin: 0 }}>
            <h3>Postes préférentiels</h3>
            <PositionChips positions={player.preferredPositions} />
          </div>
        </div>
      </section>

      <section className="page-section tight">
        <p className="section-tag">Statistiques (saison 2026-2027)</p>
        {!player.statsKnown ? (
          <p className="lede" style={{ marginTop: 16 }}>Statistiques détaillées de la saison non encore renseignées pour ce joueur.</p>
        ) : (
        <div className="stats-highlight-grid" style={{ marginTop: 16 }}>
          <div className="stats-highlight-card tone-orange">
            <Trophy size={22} />
            <h3>Championnat</h3>
            <span className="stats-highlight-sub">{player.stats.club.championship.competition}</span>
            <div className="stats-highlight-numbers">
              <div><strong>{player.stats.club.championship.matches}</strong><span>Matchs</span></div>
              <div><strong>{player.stats.club.championship.goals}</strong><span>Buts</span></div>
              <div><strong>{player.stats.club.championship.assists}</strong><span>Passes D.</span></div>
            </div>
          </div>
          <div className="stats-highlight-card tone-green">
            <Award size={22} />
            <h3>Coupe nationale</h3>
            <span className="stats-highlight-sub">{player.stats.club.cup.competition}</span>
            <div className="stats-highlight-numbers">
              <div><strong>{player.stats.club.cup.matches}</strong><span>Matchs</span></div>
              <div><strong>{player.stats.club.cup.goals}</strong><span>Buts</span></div>
              <div><strong>{player.stats.club.cup.assists}</strong><span>Passes D.</span></div>
            </div>
          </div>
          <div className="stats-highlight-card tone-flag">
            <Flag size={22} />
            <h3>Sélection Éléphants</h3>
            <span className="stats-highlight-sub">Côte d’Ivoire · toutes compétitions</span>
            <div className="stats-highlight-numbers">
              <div><strong>{player.stats.national.caps}</strong><span>Sélections</span></div>
              <div><strong>{player.stats.national.goals}</strong><span>Buts</span></div>
              <div><strong>{player.stats.national.assists}</strong><span>Passes D.</span></div>
            </div>
            {player.windowStats && (
              <span className="stats-highlight-sub" style={{ marginTop: 10 }}>
                Dont fenêtre sept.-oct. 2026 : {player.windowStats.caps} sél.{player.windowStats.goals ? `, ${player.windowStats.goals} but${player.windowStats.goals > 1 ? 's' : ''}` : ''} ({player.windowStats.opponents.join(', ')})
              </span>
            )}
          </div>
        </div>
        )}
      </section>

      <section className="page-section tight">
        <p className="section-tag">Attributs — notés sur 20 (estimation)</p>
        <div className="card-grid cols-3" style={{ marginTop: 16 }}>
          <AttributePanel title="Technique" attrs={player.attributes.technical} keyAttrs={keyAttrs} />
          <AttributePanel title="Mental" attrs={player.attributes.mental} keyAttrs={keyAttrs} />
          <AttributePanel title="Physique" attrs={player.attributes.physical} keyAttrs={keyAttrs} />
        </div>
      </section>

      <section className="page-section tight dark-section">
        <p className="section-tag" style={{ color: 'var(--fif-orange-text)' }}>Profil psychologique & rapport (estimation)</p>
        <div className="card-grid cols-3" style={{ marginTop: 16, alignItems: 'start' }}>
          <div className="info-tile"><strong>Personnalité</strong><p>{player.personality}</p></div>
          <div className="info-tile"><strong>Points forts</strong><p>{player.scoutReport.pros.join(' · ')}</p></div>
          <div className="info-tile"><strong>Axes de progression</strong><p>{player.scoutReport.cons.join(' · ')}</p></div>
        </div>
        <p className="lede" style={{ marginTop: 20 }}>{player.scoutReport.summary}</p>
        {player.traits.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <b style={{ fontSize: 12, letterSpacing: '.06em', color: '#8fa79a', textTransform: 'uppercase' }}>Caractéristiques du joueur</b>
            <div className="chip-row" style={{ marginTop: 10 }}>
              {player.traits.map((t, i) => <span key={i} className="chip">{t}</span>)}
            </div>
          </div>
        )}
      </section>

      <section className="page-section tight">
        <p className="section-tag">Profil de performance (estimation)</p>
        <div className="radar-wrap" style={{ marginTop: 16 }}><PlayerRadar axes={radarAxes} /></div>
      </section>

      <section className="page-section tight">
        <Link href="/equipes-nationales/elephants" className="button-outline">Retour à l’effectif des Éléphants</Link>
      </section>
    </main>
  )
}
