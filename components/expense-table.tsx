'use client'

import { updateExpenseStatus } from '@/app/actions/dashboard'
import { formatDateTH, formatTHB, paymentLabel } from '@/lib/money'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface Expense {
  id: string
  amount: string
  status: string
  method: string | null
  description: string | null
  paymentDate: Date | string | null
  createdAt: Date | string
}

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  const router = useRouter()
  const [updating, setUpdating] = useState<string | null>(null)

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(id)
    try {
      await updateExpenseStatus(id, newStatus)
      router.refresh()
    } catch {
      alert('Failed to update status')
    } finally {
      setUpdating(null)
    }
  }

  if (expenses.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-muted-foreground">
        No expenses yet. Record supplier payments or cash-out above.
      </div>
    )
  }

  const statusClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-900'
      case 'completed':
        return 'bg-emerald-100 text-emerald-900'
      case 'failed':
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
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="px-4 py-3 font-medium">Method</th>
            <th className="px-4 py-3 font-medium">Description</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-b border-border/60 hover:bg-muted/40">
              <td className="px-4 py-3 text-right font-medium tabular-nums text-ink">
                {formatTHB(expense.amount)}
              </td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {paymentLabel(expense.method)}
              </td>
              <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                {expense.description || '—'}
              </td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {formatDateTH(expense.paymentDate ?? expense.createdAt)}
              </td>
              <td className="px-4 py-3">
                <select
                  value={expense.status}
                  onChange={(e) => handleStatusChange(expense.id, e.target.value)}
                  disabled={updating === expense.id}
                  className={`status-pill border-0 cursor-pointer disabled:opacity-50 ${statusClass(expense.status)}`}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
