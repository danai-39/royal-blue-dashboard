'use client'

import { updatePOStatus } from '@/app/actions/dashboard'
import { formatDateTH, formatMeters, formatTHB } from '@/lib/money'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface PO {
  id: string
  poNumber: string
  vendorName: string
  quantity: number
  totalAmount: string
  status: string
  stockApplied?: boolean
  deliveryDate: Date | string | null
  createdAt: Date | string
}

export function POTable({ pos }: { pos: PO[] }) {
  const router = useRouter()
  const [updating, setUpdating] = useState<string | null>(null)

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(id)
    try {
      await updatePOStatus(id, newStatus)
      router.refresh()
    } catch {
      alert('Failed to update status')
    } finally {
      setUpdating(null)
    }
  }

  if (pos.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-muted-foreground">
        No purchase orders yet. Order fabric from a supplier above.
      </div>
    )
  }

  const statusClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-900'
      case 'delivered':
        return 'bg-emerald-100 text-emerald-900'
      case 'cancelled':
        return 'bg-red-100 text-red-900'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-3 font-medium">PO</th>
            <th className="px-4 py-3 font-medium">Vendor</th>
            <th className="px-4 py-3 font-medium text-right">ม.</th>
            <th className="px-4 py-3 font-medium text-right">Total</th>
            <th className="px-4 py-3 font-medium">Delivery</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {pos.map((po) => (
            <tr key={po.id} className="border-b border-border/60 hover:bg-muted/40">
              <td className="px-4 py-3 font-medium text-ink font-mono text-xs">
                {po.poNumber}
                {po.stockApplied && (
                  <span className="block text-[10px] text-emerald-700 font-sans mt-0.5">
                    Stock applied
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-muted-foreground">{po.vendorName}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatMeters(po.quantity)}
              </td>
              <td className="px-4 py-3 text-right font-medium tabular-nums">
                {formatTHB(po.totalAmount)}
              </td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {formatDateTH(po.deliveryDate)}
              </td>
              <td className="px-4 py-3">
                <select
                  value={po.status}
                  onChange={(e) => handleStatusChange(po.id, e.target.value)}
                  disabled={updating === po.id}
                  className={`status-pill border-0 cursor-pointer disabled:opacity-50 ${statusClass(po.status)}`}
                >
                  <option value="pending">Pending</option>
                  <option value="delivered">Delivered → +stock</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
