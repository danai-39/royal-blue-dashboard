import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { MetricsCard } from '@/components/metrics-card'
import { getDashboardMetrics } from '@/app/actions/dashboard'
import {
  formatDateTH,
  formatMeters,
  formatTHB,
  paymentLabel,
} from '@/lib/money'
import { Banknote, AlertTriangle, ClipboardList, ArrowLeftRight } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Overview — Royal Blue',
}

export default async function DashboardPage() {
  const session = await getSession()
  if (!session?.user) redirect('/sign-in')

  const metrics = await getDashboardMetrics()

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Shop floor · วันนี้
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Overview
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Welcome, {session.user.name || 'Admin'} — walk-in & phone sales at a glance
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <MetricsCard
          label="Today's sales"
          value={formatTHB(metrics.todaySalesTotal)}
          subtext={`${metrics.todaySalesCount} transactions`}
          icon={<Banknote size={22} strokeWidth={1.5} />}
        />
        <MetricsCard
          label="Cash today"
          value={formatTHB(metrics.cashToday)}
          subtext={`Transfer / PromptPay ${formatTHB(metrics.transferToday)}`}
          icon={<ArrowLeftRight size={22} strokeWidth={1.5} />}
        />
        <MetricsCard
          label="Low stock"
          value={metrics.lowStockCount}
          subtext="At or below reorder level"
          icon={<AlertTriangle size={22} strokeWidth={1.5} />}
        />
        <MetricsCard
          label="Pending POs"
          value={metrics.pendingPOCount}
          subtext="Awaiting delivery"
          icon={<ClipboardList size={22} strokeWidth={1.5} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <section className="lg:col-span-3 shop-panel rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Recent sales</h2>
            <Link href="/dashboard/sales" className="text-xs text-brand hover:underline">
              Record sale →
            </Link>
          </div>
          {metrics.recentSales.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">
              No sales yet. Start with a walk-in or phone order.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                    <th className="px-5 py-2.5 font-medium">Customer</th>
                    <th className="px-5 py-2.5 font-medium">Fabric</th>
                    <th className="px-5 py-2.5 font-medium text-right">Total</th>
                    <th className="px-5 py-2.5 font-medium">Pay</th>
                    <th className="px-5 py-2.5 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.recentSales.map((sale) => (
                    <tr key={sale.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="px-5 py-3">
                        <div className="font-medium text-ink">
                          {sale.customerName || 'Walk-in'}
                        </div>
                        {sale.customerPhone && (
                          <div className="text-xs text-muted-foreground">
                            {sale.customerPhone}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{sale.fabricName}</td>
                      <td className="px-5 py-3 text-right tabular-nums font-medium">
                        {formatTHB(sale.totalAmount)}
                      </td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">
                        {paymentLabel(sale.paymentMethod)}
                      </td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">
                        {formatDateTH(sale.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="lg:col-span-2 shop-panel rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Low stock</h2>
            <Link href="/dashboard/fabrics" className="text-xs text-brand hover:underline">
              Inventory →
            </Link>
          </div>
          {metrics.lowStockItems.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">All fabrics above reorder level.</p>
          ) : (
            <ul className="divide-y divide-border/60">
              {metrics.lowStockItems.map((f) => (
                <li
                  key={f.id}
                  className="px-5 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-ink truncate">{f.name}</p>
                    <p className="text-xs text-muted-foreground">{f.type}</p>
                  </div>
                  <span className="status-pill bg-amber-100 text-amber-900 shrink-0">
                    {formatMeters(f.stock)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
