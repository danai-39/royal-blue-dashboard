'use client'

import { addExpense } from '@/app/actions/dashboard'
import { PAYMENT_METHODS, type PaymentMethod } from '@/lib/money'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function ExpenseForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)

    try {
      await addExpense({
        amount: parseFloat(formData.get('amount') as string),
        method: (formData.get('method') as PaymentMethod) || undefined,
        description: (formData.get('description') as string) || undefined,
        paymentDate: (formData.get('paymentDate') as string) || undefined,
      })
      e.currentTarget.reset()
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record expense')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="shop-label">Amount (฿) *</label>
        <input
          type="number"
          name="amount"
          required
          step="0.01"
          min="0"
          className="shop-input"
          placeholder="0.00"
        />
      </div>
      <div>
        <label className="shop-label">Method</label>
        <select name="method" className="shop-input" defaultValue="transfer">
          {PAYMENT_METHODS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="shop-label">Payment date</label>
        <input type="date" name="paymentDate" className="shop-input" />
      </div>
      <div className="md:col-span-2">
        <label className="shop-label">Description</label>
        <textarea
          name="description"
          rows={2}
          className="shop-input h-auto py-2"
          placeholder="จ่ายซัพพลายเออร์ / ถอนเจ้าของกิจการ / ค่าใช้จ่ายร้าน"
        />
      </div>
      {error && (
        <div className="md:col-span-2 text-sm text-destructive bg-destructive/5 border border-destructive/20 px-3 py-2 rounded-md">
          {error}
        </div>
      )}
      <div className="md:col-span-2">
        <button type="submit" disabled={isLoading} className="shop-btn w-full sm:w-auto">
          {isLoading ? 'Saving…' : 'Record expense / บันทึกรายจ่าย'}
        </button>
      </div>
    </form>
  )
}
