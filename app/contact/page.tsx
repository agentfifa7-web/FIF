'use client'

import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/PageHero'
import { DemoNotice } from '@/components/site/DemoNotice'
import { getSettings } from '@/lib/cms/runtime'

const faqs = [
  { q: 'Comment obtenir une licence ?', a: 'Rendez-vous sur la page Licences, ou passez par votre club qui initie la demande depuis son Portail Clubs. Le suivi se fait ensuite dans votre espace Mon FIF.' },
  { q: 'Comment trouver un club près de chez moi ?', a: 'Utilisez la page Clubs avec les filtres ville, catégorie et genre, ou la vue Carte pour un repérage géographique.' },
  { q: 'Comment vérifier un FIF ID ?', a: 'Rendez-vous sur /verifier, saisissez l’identifiant : nom, type et statut s’affichent sans donnée privée.' },
  { q: 'Comment acheter un billet de match ?', a: 'La page Billetterie liste les événements ouverts à la vente avec leurs catégories de places et tarifs.' },
  { q: 'Comment devenir arbitre ?', a: 'Consultez la page Arbitrage puis inscrivez-vous à une session de formation initiale sur la page Formation.' },
]

export default function ContactPage() {
  const settings = getSettings()
  return (
    <main>
      <PageHero
        eyebrow="Contact Center"
        title="Contact & FAQ"
        subtitle="Une question sur les licences, les compétitions, la billetterie ou vos accès ? Consultez les questions fréquentes ou écrivez à la FIF."
        breadcrumb={[{ label: 'Contact' }]}
      />

      <section className="page-section tight">
        <div className="card-grid cols-2">
          <div>
            <p className="section-tag">Questions fréquentes</p>
            <div className="faq-list">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <p className="section-tag">Nous contacter</p>
            {settings.contactEmail ? (
              <form className="form-card" style={{ marginTop: 16, marginLeft: 0, maxWidth: 460 }} onSubmit={(e) => {
                e.preventDefault()
                const f = new FormData(e.currentTarget)
                window.location.href = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(String(f.get('subject') ?? ''))}&body=${encodeURIComponent(`${f.get('message') ?? ''}\n\n${f.get('email') ?? ''}`)}`
              }}>
                <div className="text-field"><label htmlFor="subject">Sujet</label><input id="subject" name="subject" required /></div>
                <div className="text-field"><label htmlFor="email2">Votre e-mail</label><input id="email2" name="email" type="email" required /></div>
                <div className="text-field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows={4} required /></div>
                <div className="form-actions"><button type="submit" className="button button-primary">Écrire à la FIF</button></div>
                <p className="muted" style={{ fontSize: 14, margin: '10px 0 0' }}>Votre logiciel de messagerie s’ouvre avec le message prérempli.</p>
              </form>
            ) : (
              <div style={{ marginTop: 16 }}><DemoNotice title="Coordonnées en cours de publication">Les coordonnées officielles de contact seront affichées ici dès leur renseignement par la FIF (Administration → Paramètres).</DemoNotice></div>
            )}
            <div className="chip-row" style={{ marginTop: 24 }}>
              {settings.contactEmail && <a className="chip" href={`mailto:${settings.contactEmail}`}><Mail size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{settings.contactEmail}</a>}
              {settings.contactPhone && <a className="chip" href={`tel:${settings.contactPhone.replace(/\s/g, '')}`}><Phone size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{settings.contactPhone}</a>}
              {settings.address && <span className="chip"><MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{settings.address}</span>}
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
