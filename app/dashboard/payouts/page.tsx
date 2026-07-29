import { redirect } from 'next/navigation'

/** Payouts renamed to Expenses. */
export default function PayoutsRedirect() {
  redirect('/dashboard/expenses')
}
