import { getSales, getFabrics } from '@/app/actions/dashboard'
import { SalesForm } from '@/components/sales-form'
import { SalesTable } from '@/components/sales-table'

export const metadata = { title: 'Sales — Royal Blue' }

export default async function SalesPage() {
  const [sales, fabrics] = await Promise.all([getSales(), getFabrics()])

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Counter · การขาย
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Sales
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Walk-in or phone — records meters sold and deducts stock.
        </p>
      </header>

      <section className="shop-panel rounded-lg p-5 sm:p-6 mb-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-4">
          Record sale / บันทึกการขาย
        </h2>
        <SalesForm fabrics={fabrics} />
      </section>

      <section className="shop-panel rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-semibold text-ink">History</h2>
        </div>
        <SalesTable sales={sales} fabrics={fabrics} />
      </section>
    </div>
  )
}
