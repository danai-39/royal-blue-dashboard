import { getExpenses } from '@/app/actions/dashboard'
import { ExpenseForm } from '@/components/expense-form'
import { ExpenseTable } from '@/components/expense-table'
import { MetricsCard } from '@/components/metrics-card'
import { formatTHB, parseMoney } from '@/lib/money'

export const metadata = { title: 'Expenses — Royal Blue' }

export default async function ExpensesPage() {
  const expenses = await getExpenses()

  const completed = expenses
    .filter((e) => e.status === 'completed')
    .reduce((sum, e) => sum + parseMoney(e.amount), 0)
  const pending = expenses
    .filter((e) => e.status === 'pending')
    .reduce((sum, e) => sum + parseMoney(e.amount), 0)

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Cash out · รายจ่าย
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Expenses
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Supplier payments, owner draws, and shop costs — เงินสด / โอน / PromptPay.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <MetricsCard label="Completed" value={formatTHB(completed)} />
        <MetricsCard label="Pending" value={formatTHB(pending)} />
        <MetricsCard label="Entries" value={expenses.length} />
      </div>

      <section className="shop-panel rounded-lg p-5 sm:p-6 mb-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-4">
          Record expense
        </h2>
        <ExpenseForm />
      </section>

      <section className="shop-panel rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-semibold text-ink">History</h2>
        </div>
        <ExpenseTable expenses={expenses} />
      </section>
    </div>
  )
}
