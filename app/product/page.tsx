import { permanentRedirect } from 'next/navigation'
import { findProduct } from '@/lib/products'
import { productPath } from '@/lib/seo'

// Legacy URL (/product?slug=...): 308-redirect to the canonical /product/[slug] page.
export default async function LegacyProductPage({ searchParams }: { searchParams: Promise<{ slug?: string }> }) {
  const p = findProduct((await searchParams).slug ?? '')
  permanentRedirect(p ? productPath(p) : '/shop')
}
