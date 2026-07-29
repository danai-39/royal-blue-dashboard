'use client'

import { createAuthClient } from 'better-auth/react'

// Same-origin auth via Next rewrite → royal-blue-api
export const authClient = createAuthClient()

export const { signIn, signUp, signOut, useSession } = authClient
