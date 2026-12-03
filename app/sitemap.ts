import type { MetadataRoute } from 'next'
import { allProducts } from '@/lib/products'
import { absoluteUrl, allCategories, categoryPath, productPath } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/shop'), changeFrequency: 'weekly', priority: 0.9 },
    ...allCategories.map((c) => ({ url: absoluteUrl(categoryPath(c)), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...allProducts.map((p) => ({ url: absoluteUrl(productPath(p)), changeFrequency: 'weekly' as const, priority: 0.7, images: p.images?.length ? p.images : [p.img] })),
    { url: absoluteUrl('/contact'), changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/track'), changeFrequency: 'yearly', priority: 0.3 },
  ]
}
