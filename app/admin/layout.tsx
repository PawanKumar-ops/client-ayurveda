import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { ADMIN_EMAIL } from '@/lib/admin-email'

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } }

export default async function AdminRouteLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions)
  if (!ADMIN_EMAIL || session?.user?.email !== ADMIN_EMAIL) redirect('/')
  return children
}
