import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ShopView from '@/components/ShopView'
import JsonLd from '@/components/JsonLd'
import { allProducts } from '@/lib/products'
import { allCategories, breadcrumbJsonLd, categoryPath, categorySlug, findCategory, itemListJsonLd, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ category: string }>; searchParams: Promise<{ q?: string; page?: string }> }

export const dynamicParams = false
export const generateStaticParams = () => allCategories.map((c) => ({ category: categorySlug(c) }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = findCategory((await params).category)
  if (!name) return {}
  const items = allProducts.filter((p) => p.category === name)
  return pageMetadata({
    title: `${name} – Ayurvedic ${name} Products Online`,
    description: `Shop ${items.length} Ayurvedic ${name.toLowerCase()} products from Yubhi Ayurveda, including ${items.slice(0, 3).map((p) => p.title).join(', ')}. Cash on Delivery across India.`,
    path: categoryPath(name),
    images: [items[0].img],
  })
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { q, page } = await searchParams
  const query: Record<string, string> = {}
  if (q) query.q = q
  if (page) query.page = page
  const name = findCategory((await params).category)
  if (!name) notFound()
  const items = allProducts.filter((p) => p.category === name)
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name, path: categoryPath(name) }])} />
      <JsonLd data={itemListJsonLd(items)} />
      <ShopView key={name} category={name} query={query} />
    </>
  )
}
