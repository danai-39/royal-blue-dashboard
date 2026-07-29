/** Thai Baht formatting helpers for the shop dashboard. */

const thbFormatter = new Intl.NumberFormat('th-TH', {
  style: 'currency',
  currency: 'THB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatTHB(value: string | number | null | undefined): string {
  const n = typeof value === 'number' ? value : parseFloat(String(value ?? 0))
  if (Number.isNaN(n)) return thbFormatter.format(0)
  return thbFormatter.format(n)
}

export function parseMoney(value: string | number | null | undefined): number {
  const n = typeof value === 'number' ? value : parseFloat(String(value ?? 0))
  return Number.isNaN(n) ? 0 : n
}

export function formatMeters(value: number): string {
  return `${value.toLocaleString('th-TH')} ม.`
}

export function formatDateTH(date: Date | string | null | undefined): string {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash / เงินสด' },
  { value: 'transfer', label: 'Transfer / โอน' },
  { value: 'promptpay', label: 'PromptPay' },
] as const

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value']

export function paymentLabel(method: string | null | undefined): string {
  const found = PAYMENT_METHODS.find((m) => m.value === method)
  return found?.label ?? method ?? '—'
}
