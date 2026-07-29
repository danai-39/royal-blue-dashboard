'use client'

import { deleteFabric } from '@/app/actions/dashboard'
import { formatMeters, formatTHB } from '@/lib/money'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Trash2, Search } from 'lucide-react'

interface Fabric {
  id: string
  name: string
  type: string
  color: string | null
  pricePerUnit: string
  stock: number
  reorderLevel?: number
  sku: string | null
}

export function FabricTable({ fabrics }: { fabrics: Fabric[] }) {
  const router = useRouter()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return fabrics
    return fabrics.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.type.toLowerCase().includes(q) ||
        (f.sku ?? '').toLowerCase().includes(q) ||
        (f.color ?? '').toLowerCase().includes(q)
    )
  }, [fabrics, query])

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this fabric?')) return
    try {
      await deleteFabric(id)
      router.refresh()
    } catch {
      alert('Failed to delete fabric')
    }
  }

  return (
    <div>
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <Search size={16} className="text-muted-foreground shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, type, SKU, color…"
          className="shop-input border-0 bg-transparent h-8 px-0 focus:ring-0"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 text-center text-sm text-muted-foreground">
          {fabrics.length === 0
            ? 'No fabrics yet. Add your first roll above.'
            : 'No matches for this search.'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Color</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium text-right">฿ / ม.</th>
                <th className="px-4 py-3 font-medium text-right">Stock</th>
                <th className="px-4 py-3 font-medium text-center"> </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((fabric) => {
                const low = fabric.stock <= (fabric.reorderLevel ?? 10)
                return (
                  <tr
                    key={fabric.id}
                    className="border-b border-border/60 hover:bg-muted/40"
                  >
                    <td className="px-4 py-3 font-medium text-ink">{fabric.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{fabric.type}</td>
                    <td className="px-4 py-3 text-muted-foreground">{fabric.color || '—'}</td>
                    <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                      {fabric.sku || '—'}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatTHB(fabric.pricePerUnit)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={
                          low
                            ? 'status-pill bg-amber-100 text-amber-900'
                            : 'tabular-nums text-ink'
                        }
                      >
                        {formatMeters(fabric.stock)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(fabric.id)}
                        className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-destructive/5"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
