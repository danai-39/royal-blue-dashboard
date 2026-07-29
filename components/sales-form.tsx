'use client'

import { addSale } from '@/app/actions/dashboard'
import { formatTHB, PAYMENT_METHODS, type PaymentMethod } from '@/lib/money'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Fabric {
  id: string
  name: string
  pricePerUnit: string
  stock: number
}

export function SalesForm({ fabrics }: { fabrics: Fabric[] }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [unitPrice, setUnitPrice] = useState('')

  const selected = fabrics.find((f) => f.id === selectedId)

  const handleFabricChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value
    setSelectedId(id)
    const f = fabrics.find((x) => x.id === id)
    setUnitPrice(f ? String(parseFloat(f.pricePerUnit)) : '')
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)

    try {
      await addSale({
        fabricId: formData.get('fabricId') as string,
        quantity: parseFloat(formData.get('quantity') as string),
        unitPrice: parseFloat(formData.get('unitPrice') as string),
        customerName: (formData.get('customerName') as string) || undefined,
        customerPhone: (formData.get('customerPhone') as string) || undefined,
        customerEmail: (formData.get('customerEmail') as string) || undefined,
        paymentMethod: (formData.get('paymentMethod') as PaymentMethod) || undefined,
      })
      e.currentTarget.reset()
      setSelectedId('')
      setUnitPrice('')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record sale')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2">
        <label className="shop-label">Fabric *</label>
        <select
          name="fabricId"
          required
          value={selectedId}
          onChange={handleFabricChange}
          className="shop-input"
        >
          <option value="">Select fabric</option>
          {fabrics.map((fabric) => (
            <option key={fabric.id} value={fabric.id}>
              {fabric.name} · {formatTHB(fabric.pricePerUnit)}/ม. · stock {fabric.stock} ม.
            </option>
          ))}
        </select>
        {selected && (
          <p className="text-xs text-muted-foreground mt-1">
            Available: {selected.stock} เมตร
          </p>
        )}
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
          placeholder="1.5"
        />
      </div>

      <div>
        <label className="shop-label">Unit price (฿ / ม.) *</label>
        <input
          type="number"
          name="unitPrice"
          required
          step="0.01"
          min="0"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          className="shop-input"
        />
      </div>

      <div>
        <label className="shop-label">Customer phone</label>
        <input
          type="tel"
          name="customerPhone"
          className="shop-input"
          placeholder="08x-xxx-xxxx"
        />
      </div>

      <div>
        <label className="shop-label">Customer name</label>
        <input name="customerName" className="shop-input" placeholder="ชื่อลูกค้า" />
      </div>

      <div>
        <label className="shop-label">Payment *</label>
        <select name="paymentMethod" required className="shop-input" defaultValue="cash">
          {PAYMENT_METHODS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="shop-label">Email (optional)</label>
        <input type="email" name="customerEmail" className="shop-input" placeholder="—" />
      </div>

      {error && (
        <div className="md:col-span-2 text-sm text-destructive bg-destructive/5 border border-destructive/20 px-3 py-2 rounded-md">
          {error}
        </div>
      )}

      <div className="md:col-span-2">
        <button type="submit" disabled={isLoading} className="shop-btn w-full sm:w-auto">
          {isLoading ? 'Saving…' : 'Record sale / บันทึกการขาย'}
        </button>
      </div>
    </form>
  )
}
