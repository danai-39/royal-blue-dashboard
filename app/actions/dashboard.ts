'use server'

import { apiFetch } from '@/lib/api'
import type { PaymentMethod } from '@/lib/money'
import { revalidatePath } from 'next/cache'

function revalidateShop() {
  revalidatePath('/dashboard')
  revalidatePath('/dashboard/fabrics')
  revalidatePath('/dashboard/sales')
  revalidatePath('/dashboard/purchase-orders')
  revalidatePath('/dashboard/expenses')
}

// FABRIC OPERATIONS
export async function getFabrics() {
  return apiFetch<
    Array<{
      id: string
      name: string
      type: string
      color: string | null
      pricePerUnit: string
      stock: number
      reorderLevel?: number
      sku: string | null
      description?: string | null
      imageUrl?: string | null
      createdAt: string | Date
      updatedAt: string | Date
    }>
  >('/api/fabrics')
}

export async function addFabric(data: {
  name: string
  description?: string
  type: string
  color?: string
  pricePerUnit: number
  stock: number
  reorderLevel?: number
  sku?: string
  imageUrl?: string
}) {
  const result = await apiFetch<{ id: string }>('/api/fabrics', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  revalidateShop()
  return result.id
}

export async function updateFabric(
  id: string,
  data: Partial<{
    name: string
    description: string
    type: string
    color: string
    pricePerUnit: number
    stock: number
    reorderLevel: number
    sku: string
    imageUrl: string
  }>
) {
  await apiFetch(`/api/fabrics/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
  revalidateShop()
}

export async function deleteFabric(id: string) {
  await apiFetch(`/api/fabrics/${id}`, { method: 'DELETE' })
  revalidateShop()
}

// SALES OPERATIONS
export async function getSales() {
  return apiFetch<
    Array<{
      id: string
      fabricId: string
      quantity: number
      unitPrice: string
      totalAmount: string
      customerName: string | null
      customerPhone?: string | null
      customerEmail?: string | null
      paymentMethod?: string | null
      status: string
      createdAt: string | Date
    }>
  >('/api/sales')
}

export async function addSale(data: {
  fabricId: string
  quantity: number
  unitPrice: number
  customerName?: string
  customerPhone?: string
  customerEmail?: string
  paymentMethod?: PaymentMethod
}) {
  const result = await apiFetch<{ id: string }>('/api/sales', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  revalidateShop()
  return result.id
}

// PURCHASE ORDER OPERATIONS
export async function getPurchaseOrders() {
  return apiFetch<
    Array<{
      id: string
      poNumber: string
      vendorName: string
      fabricId: string
      quantity: number
      unitPrice: string
      totalAmount: string
      status: string
      stockApplied?: boolean
      deliveryDate: string | Date | null
      createdAt: string | Date
    }>
  >('/api/purchase-orders')
}

export async function addPurchaseOrder(data: {
  poNumber: string
  vendorName: string
  fabricId: string
  quantity: number
  unitPrice: number
  deliveryDate?: string
}) {
  const result = await apiFetch<{ id: string }>('/api/purchase-orders', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  revalidateShop()
  return result.id
}

export async function updatePOStatus(id: string, status: string) {
  await apiFetch(`/api/purchase-orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  revalidateShop()
}

// EXPENSE OPERATIONS
export async function getExpenses() {
  return apiFetch<
    Array<{
      id: string
      amount: string
      status: string
      method: string | null
      description: string | null
      paymentDate: string | Date | null
      createdAt: string | Date
    }>
  >('/api/expenses')
}

export async function getPayouts() {
  return getExpenses()
}

export async function addExpense(data: {
  amount: number
  method?: PaymentMethod
  description?: string
  paymentDate?: string
}) {
  const result = await apiFetch<{ id: string }>('/api/expenses', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  revalidateShop()
  return result.id
}

export async function addPayout(data: {
  amount: number
  method?: string
  description?: string
  paymentDate?: string
}) {
  return addExpense({
    amount: data.amount,
    method: data.method as PaymentMethod | undefined,
    description: data.description,
    paymentDate: data.paymentDate,
  })
}

export async function updateExpenseStatus(id: string, status: string) {
  await apiFetch(`/api/expenses/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  revalidateShop()
}

export async function updatePayoutStatus(id: string, status: string) {
  return updateExpenseStatus(id, status)
}

// DASHBOARD METRICS
export async function getDashboardMetrics() {
  return apiFetch<{
    todaySalesTotal: number
    todaySalesCount: number
    cashToday: number
    transferToday: number
    lowStockCount: number
    lowStockItems: Array<{
      id: string
      name: string
      type: string
      stock: number
      reorderLevel?: number
    }>
    pendingPOCount: number
    pendingPOs: unknown[]
    recentSales: Array<{
      id: string
      fabricId: string
      fabricName: string
      customerName: string | null
      customerPhone?: string | null
      totalAmount: string
      paymentMethod?: string | null
      createdAt: string | Date
      status: string
    }>
    totalSalesAllTime: number
    expensePending: number
  }>('/api/metrics')
}
