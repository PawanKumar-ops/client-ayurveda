import type { Metadata } from 'next'
import { allProducts, type Product } from '@/lib/products'

/** Public origin used for canonical URLs, sitemap and structured data. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || 'https://yubhiayurveda.com').replace(/\/$/, '')
export const SITE_NAME = 'Yubhi Ayurveda'
export const SITE_DESCRIPTION =
  'Shop authentic Ayurvedic skin care, hair care and wellness products from Yubhi Ayurveda. Natural ingredients, free shipping over ₹999 and Cash on Delivery across India.'

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
export const priceNumber = (s: string) => Number(s.replace(/[^\d.]/g, '')) || 0

export const productPath = (p: Pick<Product, 'slug'>) => `/product/${encodeURIComponent(p.slug)}`
export const categorySlug = (name: string) =>
  name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
export const categoryPath = (name: string) => `/shop/category/${categorySlug(name)}`

export const allCategories = Array.from(new Set(allProducts.map((p) => p.category)))
export const findCategory = (slug: string) => allCategories.find((c) => categorySlug(c) === slug)

const clip = (s: string, n = 160) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)

/** Builds consistent page metadata with a self-referencing canonical and matching Open Graph/Twitter data. */
export function pageMetadata({
  title, description, path, images, noindex, type = 'website',
}: { title: string; description: string; path: string; images?: string[]; noindex?: boolean; type?: 'website' | 'article' }): Metadata {
  const desc = clip(description)
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { title, description: desc, url: path, siteName: SITE_NAME, type, locale: 'en_IN', images },
    twitter: { card: images?.length ? 'summary_large_image' : 'summary', title, description: desc, images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export const productDescription = (p: Product) =>
  clip(`${p.title}${p.size ? ` (${p.size})` : ''} – ${p.description || p.desc}. Buy online at ${p.price} with Cash on Delivery across India.`)

export function productJsonLd(p: Product) {
  const url = absoluteUrl(productPath(p))
  const offers = p.variants?.length
    ? p.variants.map((v) => ({ '@type': 'Offer', name: v.label, price: priceNumber(v.price), priceCurrency: 'INR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url }))
    : [{ '@type': 'Offer', price: priceNumber(p.price), priceCurrency: 'INR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url }]
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.title,
    description: p.description || p.desc,
    image: p.images?.length ? p.images : [p.img],
    sku: p.id,
    category: p.category,
    url,
    brand: { '@type': 'Brand', name: SITE_NAME },
    ...(p.size ? { size: p.size } : {}),
    offers: offers.length === 1 ? offers[0] : offers,
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  }
}

export function itemListJsonLd(products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(productPath(p)), name: p.title })),
  }
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: 'nishamalik@yubhiayurveda.com',
      telephone: '+91-8397082020',
      contactPoint: { '@type': 'ContactPoint', telephone: '+91-8397082020', contactType: 'customer service', areaServed: 'IN', availableLanguage: ['en', 'hi'] },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/shop?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
    },
  ],
}
