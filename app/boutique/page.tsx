import { products } from '@/lib/data/mock'
import { PageHero } from '@/components/site/PageHero'
import { StoreGrid } from '@/components/site/StoreGrid'
import { DemoBadge } from '@/components/site/DemoBadge'
import { loadCms } from '@/lib/cms/server'

export const metadata = { title: 'Boutique | FIF Store' }

export default async function StorePage() {
  await loadCms()
  return (
    <main>
      <PageHero
        eyebrow="FIF Store"
        title="Boutique"
        subtitle="Maillots, tenues, accessoires et collections officielles Éléphants. Floquage du nom et du numéro en option."
        breadcrumb={[{ label: 'Boutique' }]}
        meta={[{ value: String(products.length), label: 'Articles disponibles' }]}
      />
      <section className="page-section tight">
        <StoreGrid products={products} />
      </section>
      <section className="page-section tight"><DemoBadge /></section>
    </main>
  )
}
