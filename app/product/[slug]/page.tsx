import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'
import JsonLd from '@/components/JsonLd'
import { allProducts, findProduct } from '@/lib/products'
import { breadcrumbJsonLd, categoryPath, pageMetadata, productDescription, productJsonLd, productPath } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => allProducts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProduct((await params).slug)
  if (!p) return {}
  return pageMetadata({
    title: `${p.title}${p.size ? ` – ${p.size}` : ''}`,
    description: productDescription(p),
    path: productPath(p),
    images: p.images?.length ? p.images : [p.img],
  })
}

export default async function ProductPage({ params }: Props) {
  const p = findProduct((await params).slug)
  if (!p) notFound()
  return (
    <>
      <JsonLd data={productJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name: p.category, path: categoryPath(p.category) }, { name: p.title, path: productPath(p) }])} />
      <ProductDetail slug={p.slug} />
    </>
  )
}
