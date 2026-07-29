'use client'

import {
  formatDateTH,
  formatMeters,
  formatTHB,
  paymentLabel,
} from '@/lib/money'

interface Sale {
  id: string
  fabricId: string
  customerName: string | null
  customerPhone?: string | null
  quantity: number
  unitPrice: string
  totalAmount: string
  paymentMethod?: string | null
  createdAt: Date | string
}

interface Fabric {
  id: string
  name: string
}

export function SalesTable({
  sales,
  fabrics = [],
}: {
  sales: Sale[]
  fabrics?: Fabric[]
}) {
  const nameById = Object.fromEntries(fabrics.map((f) => [f.id, f.name]))

  if (sales.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-muted-foreground">
        No sales yet. Record a walk-in or phone sale above.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Fabric</th>
            <th className="px-4 py-3 font-medium text-right">ม.</th>
            <th className="px-4 py-3 font-medium text-right">Total</th>
            <th className="px-4 py-3 font-medium">Pay</th>
            <th className="px-4 py-3 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id} className="border-b border-border/60 hover:bg-muted/40">
              <td className="px-4 py-3">
                <div className="font-medium text-ink">
                  {sale.customerName || 'Walk-in'}
                </div>
                {sale.customerPhone && (
                  <div className="text-xs text-muted-foreground tabular-nums">
                    {sale.customerPhone}
                  </div>
                )}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {nameById[sale.fabricId] ?? '—'}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatMeters(sale.quantity)}
              </td>
              <td className="px-4 py-3 text-right font-medium tabular-nums text-ink">
                {formatTHB(sale.totalAmount)}
              </td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {paymentLabel(sale.paymentMethod)}
              </td>
              <td className="px-4 py-3 text-muted-foreground text-xs">
                {formatDateTH(sale.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
