import { getFabrics } from '@/app/actions/dashboard'
import { FabricForm } from '@/components/fabric-form'
import { FabricTable } from '@/components/fabric-table'

export const metadata = { title: 'Fabrics — Royal Blue' }

export default async function FabricsPage() {
  const fabrics = await getFabrics()

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Inventory · สต็อกผ้า
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Fabrics
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Track rolls in meters (เมตร). Sales and deliveries update stock automatically.
        </p>
      </header>

      <section className="shop-panel rounded-lg p-5 sm:p-6 mb-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-4">Add fabric</h2>
        <FabricForm />
      </section>

      <section className="shop-panel rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-semibold text-ink">
            Catalog · {fabrics.length}
          </h2>
        </div>
        <FabricTable fabrics={fabrics} />
      </section>
    </div>
  )
}
