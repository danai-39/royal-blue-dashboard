import { headers } from 'next/headers'

const API_URL =
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:4000'

export type SessionUser = {
  id: string
  name?: string | null
  email?: string | null
}

export type Session = {
  user: SessionUser
} | null

/** Load Better Auth session from royal-blue-api (cookie forwarded). */
export async function getSession(): Promise<Session> {
  const h = await headers()
  const cookie = h.get('cookie') ?? ''
  if (!cookie) return null

  try {
    const res = await fetch(`${API_URL}/api/auth/get-session`, {
      headers: { Cookie: cookie },
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { user?: SessionUser } | null
    if (!data?.user) return null
    return { user: data.user }
  } catch {
    return null
  }
}
