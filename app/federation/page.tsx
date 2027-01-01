import Link from 'next/link'
import { ArrowRight, Calendar, Info, Landmark, Mail, MapPin, Phone } from 'lucide-react'
import {
  presidentProfile, executiveCommittee, executiveCommitteeSourceNote, executiveCommitteeDepartures, federationManagement, commissions, officialDocuments,
  federationDirections, federationMilestones,
  clubs, players, referees, stadiums, regions, competitions,
} from '@/lib/data/mock'
import { PageHero } from '@/components/site/PageHero'
import { PersonPortrait } from '@/components/site/PersonPortrait'
import { DemoBadge } from '@/components/site/DemoBadge'
import { loadCms } from '@/lib/cms/server'

export const metadata = { title: 'La Fédération | FIF' }

const ORGS = ['FIF', 'CAF', 'FIFA'] as const

const MISSIONS = [
  'Structurer, développer et promouvoir le football sous toutes ses formes sur l’ensemble du territoire ivoirien.',
  'Représenter la Côte d’Ivoire auprès de la CAF et de la FIFA.',
  'Organiser les compétitions nationales et sélectionner les équipes nationales.',
  'Former et certifier les joueurs, entraîneurs, arbitres et dirigeants.',
  'Garantir l’éthique, l’intégrité et la bonne gouvernance du football ivoirien.',
]

export default async function FederationPage() {
  await loadCms()
  return (
    <main>
      <PageHero
        eyebrow="Institution"
        title="La Fédération Ivoirienne de Football"
        subtitle="Gouvernance, présidence, comité exécutif, commissions, textes officiels et transparence."
        breadcrumb={[{ label: 'Fédération' }]}
        meta={[
          { value: String(executiveCommittee.length + 1), label: 'Membres de gouvernance' },
          { value: String(commissions.length), label: 'Commissions' },
        ]}
      />

      <section className="page-section tight" id="missions">
        <p className="section-tag">Missions</p>
        <div className="card-grid cols-2" style={{ marginTop: 16 }}>
          {MISSIONS.map((m, i) => (
            <div className="info-tile" key={i}><p>{m}</p></div>
          ))}
        </div>
      </section>

      <section className="page-section tight" id="chiffres-cles">
        <p className="section-tag">Chiffres clés</p>
        <div className="card-grid cols-4" style={{ marginTop: 16 }}>
          <div className="stat-card"><strong>{clubs.length}</strong><span>Clubs affiliés</span></div>
          <div className="stat-card"><strong>{players.length.toLocaleString('fr-FR')}</strong><span>Joueurs enregistrés (effectifs officiels)</span></div>
          {referees.length > 0 && <div className="stat-card"><strong>{referees.length}</strong><span>Arbitres</span></div>}
          <div className="stat-card"><strong>{competitions.length}</strong><span>Compétitions organisées</span></div>
          <div className="stat-card"><strong>{stadiums.length}</strong><span>Grands stades référencés</span></div>
          <div className="stat-card"><strong>{regions.length}</strong><span>Régions couvertes</span></div>
        </div>
      </section>

      <section className="page-section tight" id="president">
        <p className="section-tag">Présidence</p>
        <Link href="/federation/president" className="president-preview">
          {presidentProfile.photoUrl
            ? <img src={presidentProfile.photoUrl} alt={presidentProfile.name} className="round-photo" width={110} height={110} />
            : <PersonPortrait seed={presidentProfile.name} size={110} />}
          <div>
            <strong>{presidentProfile.name}</strong>
            <span>{presidentProfile.role} · depuis {presidentProfile.since} · réélu le 12 septembre 2026</span>
            <p>Programme 2026-2030 « {presidentProfile.programme.name} » : {presidentProfile.programme.axes.map((a) => a.title).join(', ').toLowerCase()}.</p>
          </div>
          <ArrowRight />
        </Link>
      </section>

      <section className="page-section tight" id="comite">
        <div className="page-section-head">
          <div><p className="section-tag">Comité exécutif</p><h2 style={{ fontSize: 24 }}>Mandat 2026-2030</h2></div>
        </div>
        <div className="card-grid" style={{ marginTop: 16 }}>
          <Link href="/federation/president" className="entity-card">
            {presidentProfile.photoUrl
              ? <img src={presidentProfile.photoUrl} alt={presidentProfile.name} className="round-photo" width={64} height={64} />
              : <PersonPortrait seed={presidentProfile.name} size={64} />}
            <div><strong>{presidentProfile.name}</strong><span>Président</span></div>
            <ArrowRight />
          </Link>
          {executiveCommittee.map((m) => (
            <Link key={m.id} href={`/federation/comite/${m.slug}`} className="entity-card">
              {m.photoUrl
                ? <img src={m.photoUrl} alt={m.name} className="round-photo" width={64} height={64} />
                : <PersonPortrait seed={m.name} size={64} />}
              <div><strong>{m.name}</strong><span>{m.role}{m.since === 2026 ? ' · nouveau' : ''}</span></div>
              <ArrowRight />
            </Link>
          ))}
        </div>
        <p className="press-source-note" style={{ marginTop: 16 }}><Info size={13} /> {executiveCommitteeSourceNote}</p>
        <p className="lede" style={{ fontSize: 13, marginTop: 8 }}>Ne figurent plus au Comité exécutif depuis 2026 : {executiveCommitteeDepartures.join(', ')}.</p>
        <h3 style={{ fontSize: 18, marginTop: 24 }}>Cabinet et directions</h3>
        {federationManagement.map((n) => (
          <div key={n.article} style={{ marginTop: 12 }}>
            <p className="lede" style={{ fontSize: 15 }}>{n.text}</p>
            <Link href={`/actualites/${n.article}`} className="text-link">Lire l’actualité</Link>
          </div>
        ))}
      </section>

      <section className="page-section tight dark-section" id="commissions">
        <p className="section-tag" style={{ color: 'var(--fif-orange-text)' }}>Commissions</p>
        <div className="card-grid cols-2" style={{ marginTop: 16 }}>
          {commissions.map((c) => (
            <Link href={`/federation/commissions/${c.slug}`} className="entity-card" key={c.id}>
              <div><strong>{c.name}</strong><span>{c.mission}</span></div>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>

      <section className="page-section tight" id="directions">
        <div className="page-section-head">
          <div><p className="section-tag">Directions</p><h2 style={{ fontSize: 24 }}>Services administratifs et techniques</h2></div>
        </div>
        <div className="card-grid cols-2" style={{ marginTop: 16 }}>
          {federationDirections.map((d, i) => (
            <div className="entity-card" key={i}>
              <div><strong>{d.name}</strong><span>{d.mission}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section tight dark-section" id="historique">
        <p className="section-tag" style={{ color: 'var(--fif-orange-text)' }}>Historique</p>
        <div className="checkin-list" style={{ marginTop: 16 }}>
          {federationMilestones.map((m, i) => (
            <div className="checkin-row" key={i}>
              <Calendar size={18} />
              <div><strong>{m.year}</strong><span>{m.event}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section tight" id="documents">
        <div className="page-section-head">
          <div><p className="section-tag">Statuts & règlements</p><h2 style={{ fontSize: 24 }}>Textes par organisation</h2></div>
          <Link href="/documents" className="text-link">Tous les documents <ArrowRight /></Link>
        </div>
        {ORGS.map((org) => (
          <div key={org} style={{ marginTop: 20 }}>
            <b style={{ fontSize: 12, letterSpacing: '.06em', color: 'var(--muted)', textTransform: 'uppercase' }}>{org}</b>
            <div className="card-grid cols-2" style={{ marginTop: 10 }}>
              {officialDocuments.filter((d) => d.organization === org).slice(0, 4).map((d) => (
                <Link href={`/documents/${d.slug}`} className="entity-card" key={d.id}>
                  <Landmark size={18} color="var(--fif-orange-text)" />
                  <div><strong>{d.title}</strong><span>{d.category}</span></div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="page-section tight" id="transparence">
        <p className="section-tag">FIF Transparence</p>
        <p className="lede">Programme du Président, budget, décisions, appels d’offres et statistiques institutionnelles : tout est consultable dans la Transparence FIF.</p>
        <Link href="/federation/transparence" className="button button-primary" style={{ marginTop: 16 }}>Ouvrir la Transparence FIF <ArrowRight /></Link>
      </section>

      <section className="page-section tight dark-section" id="contacts">
        <p className="section-tag" style={{ color: 'var(--fif-orange-text)' }}>Contacts</p>
        <div className="card-grid cols-3" style={{ marginTop: 16 }}>
          <div className="info-tile"><MapPin /><strong>Siège fédéral</strong><p>Cocody, Abidjan, Côte d’Ivoire</p></div>
          <div className="info-tile"><Phone /><strong>Standard</strong><p>+225 27 22 00 00 00</p></div>
          <div className="info-tile"><Mail /><strong>Courriel</strong><p>contact@fif.ci</p></div>
        </div>
      </section>

      <section className="page-section tight"><DemoBadge /></section>
    </main>
  )
}
