'use client'

import { CountryFlag } from './CountryFlag'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CreditCard, GraduationCap, Heart, IdCard, LogOut, Package, ShoppingBag, Ticket, UserRound } from 'lucide-react'
import { accountStatus, identityProgress, maskPhone, signOut, updateAccount, useAccount } from '@/lib/account'
import { FifIdCardFront } from './FifIdCard'
import { MyAcademy } from './MyAcademy'
import { SupportPicker, supportModeOf, type SupportMode } from './SupportPicker'
import { supportClub, supportNationalTeams } from '@/lib/data/supporters'
import { fanLevelProgress, useFanProfile } from '@/lib/fan'
import { useTickets } from '@/lib/tickets'
import { formatMoney } from '@/lib/format'
import type { ShopOrder } from '@/lib/cart'

// Espace personnel du titulaire d'un FIF ID connecté (supporter, joueur,
// dirigeant, entraîneur, arbitre, agent, journaliste).
export function AccountDashboard({ nextMatch, news }: { nextMatch: React.ReactNode; news: React.ReactNode }) {
  const { account, ready } = useAccount()
  const [orders, setOrders] = useState<ShopOrder[]>([])
  const { tickets } = useTickets()
  const { profile: fan } = useFanProfile()
  const [editing, setEditing] = useState(false)
  const [support, setSupport] = useState<{ mode: SupportMode; nationalTeamId: string; clubId: string }>({ mode: 'nation', nationalTeamId: '', clubId: '' })
  const validTickets = tickets.filter((t) => t.status === 'Valide')

  useEffect(() => {
    try { setOrders(JSON.parse(window.localStorage.getItem('fif-store-orders') ?? '[]')) } catch { setOrders([]) }
  }, [account])

  if (!ready) return null

  if (!account) {
    return (
      <div className="dashboard-panel" style={{ margin: 0, maxWidth: 720 }}>
        <h2 className="panel-title"><UserRound size={18} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--fif-orange-text)' }} />À qui s’adresse « Mon compte » ?</h2>
        <p className="lede" style={{ fontSize: 15 }}>
          « Mon compte » est l’espace personnel de toute personne qui possède un <b>FIF ID</b> : supporters, joueurs et joueuses, dirigeants de club, entraîneurs, arbitres, agents et journalistes.
          On y retrouve son identifiant FIF ID et son QR code, son club favori, ses commandes de la boutique, ses billets et les prochains matchs à suivre.
        </p>
        <p className="lede" style={{ fontSize: 15 }}>Le FIF ID se crée gratuitement avec un simple numéro de téléphone — sans email ni mot de passe.</p>
        <div className="button-group" style={{ marginTop: 18 }}>
          <Link href="/inscription" className="button button-primary">Créer mon FIF ID</Link>
          <Link href="/connexion" className="button-outline">Se connecter</Link>
        </div>
      </div>
    )
  }

  const status = accountStatus(account)
  const progress = identityProgress(account)
  const team = supportNationalTeams.find((t) => t.id === account.favoriteNationalTeamId)
  const club = supportClub(account.favoriteClubId)

  function saveSupport() {
    if (support.mode !== 'club' && !support.nationalTeamId) return
    if (support.mode !== 'nation' && !support.clubId) return
    updateAccount({ favoriteNationalTeamId: support.mode !== 'club' ? support.nationalTeamId : undefined, favoriteClubId: support.mode !== 'nation' ? support.clubId : undefined })
    setEditing(false)
  }
  const created = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(account.createdAt))

  return (
    <div className="account-grid">
      <div className="account-card-col">
        <Link href="/compte/carte" className="fid-sizer" aria-label="Ouvrir ma carte FIF ID"><FifIdCardFront account={account} /></Link>
        {!progress.complete ? (
          <div className="account-complete">
            <div className="progress-track"><div className="progress-fill" style={{ width: `${(progress.done / progress.total) * 100}%` }} /></div>
            <p>Identité complétée à {Math.round((progress.done / progress.total) * 100)} % — complétez-la pour obtenir votre carte.</p>
            <Link href="/compte/identite" className="button button-primary">Compléter mon identité</Link>
          </div>
        ) : (
          <Link href="/compte/carte" className="button-outline" style={{ alignSelf: 'flex-start' }}><CreditCard size={14} /> Ma carte : recto, verso, carte physique</Link>
        )}
      </div>

      <div className="dashboard-panel" style={{ margin: 0 }}>
        <h3>Bonjour, {account.fullName.split(/\s+/)[0]}</h3>
        <div className="dashboard-list">
          <div><small>Téléphone</small><b>{maskPhone(account.phone)}</b></div>
          <div><small>Profil</small><b>{account.role}</b></div>
          {account.matricule && <div><small>Matricule</small><b>{account.matricule}</b></div>}
          <div><small>FIF ID créé le</small><b>{created}</b></div>
        </div>
        {status.tone !== 'ok' && (
          <p className="lede" style={{ fontSize: 13, marginTop: 12 }}>Votre profil {account.role.toLowerCase()} sera activé après vérification de votre matricule par la FIF.</p>
        )}
        <button type="button" className="button-outline" style={{ marginTop: 16 }} onClick={signOut}><LogOut size={14} /> Se déconnecter</button>
      </div>

      <div className="dashboard-panel" style={{ margin: 0 }}>
        <h3><Heart size={16} style={{ verticalAlign: 'middle', marginRight: 6, color: 'var(--fif-orange-text)' }} />Je supporte</h3>
        {editing ? (
          <>
            <SupportPicker mode={support.mode} nationalTeamId={support.nationalTeamId} clubId={support.clubId} onChange={setSupport} idPrefix="acc" />
            <div className="button-group">
              <button type="button" className="button button-primary" onClick={saveSupport}>Enregistrer</button>
              <button type="button" className="button-outline" onClick={() => setEditing(false)}>Annuler</button>
            </div>
          </>
        ) : (
          <>
            <div className="supporter-teams">
              {team && <Link href={team.href} className="supporter-team"><CountryFlag country="Côte d’Ivoire" size={26} />{team.name}</Link>}
              {club && <Link href={club.href} className="supporter-team">{club.crestUrl ? <img src={club.crestUrl} alt="" /> : <i>⚽</i>}{club.name}</Link>}
              {!team && !club && <span className="lede" style={{ fontSize: 14 }}>Aucune équipe choisie.</span>}
            </div>
            {fan && <p className="lede" style={{ fontSize: 13, margin: '12px 0 0' }}>{fanLevelProgress(fan.xp).level.icon} {fanLevelProgress(fan.xp).level.name} · {fan.xp.toLocaleString('fr-FR')} XP · {fan.badges.length} badge{fan.badges.length > 1 ? 's' : ''}</p>}
            <div className="button-group" style={{ marginTop: 12 }}>
              <Link href="/supporters" className="button button-primary">Mon espace supporter</Link>
              <button type="button" className="button-outline" onClick={() => { setSupport({ mode: supportModeOf(account.favoriteNationalTeamId, account.favoriteClubId), nationalTeamId: account.favoriteNationalTeamId ?? '', clubId: account.favoriteClubId ?? '' }); setEditing(true) }}>Modifier</button>
            </div>
          </>
        )}
      </div>

      <div className="dashboard-panel" style={{ margin: 0 }}>
        <h3><Package size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Mes commandes boutique</h3>
        {orders.length === 0 ? (
          <p className="lede" style={{ fontSize: 14 }}>Aucune commande pour le moment. <Link href="/boutique" className="text-link" style={{ display: 'inline' }}>Découvrir la boutique →</Link></p>
        ) : (
          <div className="dashboard-list">
            {orders.slice(0, 5).map((o) => (
              <div key={o.ref}>
                <div><b>{o.ref}</b><small>{new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(o.date))} · {o.lines.reduce((n, l) => n + l.qty, 0)} article(s) · {o.payment}</small></div>
                <b>{formatMoney(o.total)}</b>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="dashboard-panel" style={{ margin: 0 }}>
        <h3><Ticket size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Mes billets</h3>
        {validTickets.length ? (
          <div className="dashboard-list">
            {validTickets.slice(0, 3).map((t) => <div key={t.id}><div><b>{t.eventLabel}</b><small>{t.tierName} · {t.holder}</small></div><span className="status-pill ok">{t.status}</span></div>)}
          </div>
        ) : <p className="lede" style={{ fontSize: 14 }}>Aucun billet actif.</p>}
        <Link href={validTickets.length ? '/billetterie/mes-billets' : '/billetterie'} className="text-link">{validTickets.length ? 'Voir mes billets (QR) →' : 'Voir la billetterie →'}</Link>
      </div>

      <div className="dashboard-panel" style={{ margin: 0 }}>
        <h3><GraduationCap size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Mes formations</h3>
        <MyAcademy compact />
      </div>

      <div className="dashboard-panel account-wide" style={{ margin: 0 }}>
        <h3>Prochain match à suivre</h3>
        {nextMatch}
      </div>

      <div className="account-wide">
        <p className="section-tag">Actualités</p>
        <div style={{ marginTop: 16 }}>{news}</div>
      </div>
    </div>
  )
}
