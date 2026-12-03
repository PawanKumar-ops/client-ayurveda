import type { Metadata } from 'next'
import ShopView from '@/components/ShopView'
import { pageMetadata } from '@/lib/seo'

type Props = { searchParams: Promise<{ q?: string; page?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q, page } = await searchParams
  const base = pageMetadata({
    title: 'Shop All Ayurvedic Products',
    description: 'Browse the full Yubhi Ayurveda range – Ayurvedic skin care, hair care, face washes, sunscreens, kits and wellness products. Free shipping over ₹999, Cash on Delivery.',
    path: page && Number(page) > 1 ? `/shop?page=${Number(page)}` : '/shop',
  })
  // Search result pages are thin/duplicate content: keep them out of the index but let crawlers follow links.
  if (q?.trim()) return { ...base, title: `Search results for “${q.trim()}”`, alternates: { canonical: '/shop' }, robots: { index: false, follow: true } }
  return base
}

export default async function ShopPage({ searchParams }: Props) {
  const { q, page } = await searchParams
  const query: Record<string, string> = {}
  if (q) query.q = q
  if (page) query.page = page
  return <ShopView query={query} />
}
