import { getPurchaseOrders, getFabrics } from '@/app/actions/dashboard'
import { POForm } from '@/components/po-form'
import { POTable } from '@/components/po-table'

export const metadata = { title: 'Purchase Orders — Royal Blue' }

export default async function PurchaseOrdersPage() {
  const [pos, fabrics] = await Promise.all([getPurchaseOrders(), getFabrics()])

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Supply · ใบสั่งซื้อ
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Purchase orders
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Order from vendors. Mark Delivered to add meters to stock (once).
        </p>
      </header>

      <section className="shop-panel rounded-lg p-5 sm:p-6 mb-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-4">New PO</h2>
        <POForm fabrics={fabrics} />
      </section>

      <section className="shop-panel rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-semibold text-ink">Orders</h2>
        </div>
        <POTable pos={pos} />
      </section>
    </div>
  )
}
