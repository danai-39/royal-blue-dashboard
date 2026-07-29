'use client'

import { addFabric } from '@/app/actions/dashboard'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function FabricForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)

    try {
      await addFabric({
        name: formData.get('name') as string,
        description: (formData.get('description') as string) || undefined,
        type: formData.get('type') as string,
        color: (formData.get('color') as string) || undefined,
        pricePerUnit: parseFloat(formData.get('pricePerUnit') as string),
        stock: parseFloat(formData.get('stock') as string),
        reorderLevel: formData.get('reorderLevel')
          ? parseFloat(formData.get('reorderLevel') as string)
          : 10,
        sku: (formData.get('sku') as string) || undefined,
        imageUrl: (formData.get('imageUrl') as string) || undefined,
      })
      e.currentTarget.reset()
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add fabric')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="shop-label">Fabric name *</label>
        <input name="name" required className="shop-input" placeholder="ผ้าคอตตอนพรีเมียม" />
      </div>
      <div>
        <label className="shop-label">Type *</label>
        <select name="type" required className="shop-input">
          <option value="">Select type</option>
          <option value="Cotton">Cotton / คอตตอน</option>
          <option value="Silk">Silk / ไหม</option>
          <option value="Wool">Wool / วูล</option>
          <option value="Linen">Linen / ลินิน</option>
          <option value="Polyester">Polyester</option>
          <option value="Blend">Blend / ผสม</option>
        </select>
      </div>
      <div>
        <label className="shop-label">Color</label>
        <input name="color" className="shop-input" placeholder="Navy / กรมท่า" />
      </div>
      <div>
        <label className="shop-label">SKU</label>
        <input name="sku" className="shop-input" placeholder="FAB-001" />
      </div>
      <div>
        <label className="shop-label">Price / meter (฿) *</label>
        <input
          type="number"
          name="pricePerUnit"
          required
          step="0.01"
          min="0"
          className="shop-input"
          placeholder="0.00"
        />
      </div>
      <div>
        <label className="shop-label">Stock (เมตร) *</label>
        <input
          type="number"
          name="stock"
          required
          step="0.1"
          min="0"
          className="shop-input"
          placeholder="0"
        />
      </div>
      <div>
        <label className="shop-label">Reorder level (เมตร)</label>
        <input
          type="number"
          name="reorderLevel"
          step="0.1"
          min="0"
          defaultValue={10}
          className="shop-input"
        />
      </div>
      <div>
        <label className="shop-label">Image URL</label>
        <input type="url" name="imageUrl" className="shop-input" placeholder="https://..." />
      </div>
      <div className="md:col-span-2">
        <label className="shop-label">Description</label>
        <textarea name="description" rows={2} className="shop-input h-auto py-2" />
      </div>
      {error && (
        <div className="md:col-span-2 text-sm text-destructive bg-destructive/5 border border-destructive/20 px-3 py-2 rounded-md">
          {error}
        </div>
      )}
      <div className="md:col-span-2">
        <button type="submit" disabled={isLoading} className="shop-btn w-full sm:w-auto">
          {isLoading ? 'Saving…' : 'Add fabric / เพิ่มผ้า'}
        </button>
      </div>
    </form>
  )
}
