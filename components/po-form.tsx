'use client'

import { addPurchaseOrder } from '@/app/actions/dashboard'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Fabric {
  id: string
  name: string
}

export function POForm({ fabrics }: { fabrics: Fabric[] }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)

    try {
      await addPurchaseOrder({
        poNumber: formData.get('poNumber') as string,
        vendorName: formData.get('vendorName') as string,
        fabricId: formData.get('fabricId') as string,
        quantity: parseFloat(formData.get('quantity') as string),
        unitPrice: parseFloat(formData.get('unitPrice') as string),
        deliveryDate: (formData.get('deliveryDate') as string) || undefined,
      })
      e.currentTarget.reset()
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create PO')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="shop-label">PO number *</label>
        <input name="poNumber" required className="shop-input" placeholder="PO-2026-001" />
      </div>
      <div>
        <label className="shop-label">Vendor *</label>
        <input name="vendorName" required className="shop-input" placeholder="ชื่อผู้ขาย / โรงงาน" />
      </div>
      <div>
        <label className="shop-label">Fabric *</label>
        <select name="fabricId" required className="shop-input">
          <option value="">Select fabric</option>
          {fabrics.map((fabric) => (
            <option key={fabric.id} value={fabric.id}>
              {fabric.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="shop-label">Quantity (เมตร) *</label>
        <input
          type="number"
          name="quantity"
          required
          min="0.1"
          step="0.1"
          className="shop-input"
        />
      </div>
      <div>
        <label className="shop-label">Unit cost (฿ / ม.) *</label>
        <input
          type="number"
          name="unitPrice"
          required
          step="0.01"
          min="0"
          className="shop-input"
        />
      </div>
      <div>
        <label className="shop-label">Expected delivery</label>
        <input type="date" name="deliveryDate" className="shop-input" />
      </div>
      {error && (
        <div className="md:col-span-2 text-sm text-destructive bg-destructive/5 border border-destructive/20 px-3 py-2 rounded-md">
          {error}
        </div>
      )}
      <div className="md:col-span-2">
        <button type="submit" disabled={isLoading} className="shop-btn w-full sm:w-auto">
          {isLoading ? 'Creating…' : 'Create PO / สร้างใบสั่งซื้อ'}
        </button>
      </div>
    </form>
  )
}
