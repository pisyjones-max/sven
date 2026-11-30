import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { CATEGORIES, CITIES, KIND_LABEL, catHref, thinLanding } from '@/lib/catalog'
import { listPublicPartners } from '@/lib/store'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const u = (path: string, priority: number) => ({ url: SITE_URL + path, lastModified: now, priority })
  const partners = await listPublicPartners().catch(() => [])
  return [
    u('/', 1),
    u('/partner/register', 0.6),
    u('/master', 0.7),
    u('/helper', 0.6),
    ...Object.values(KIND_LABEL).map(k => u(`/${k.path}`, 0.9)),
    ...CATEGORIES.map(c => u(catHref(c), 0.8)),
    ...CATEGORIES.flatMap(c => CITIES.filter(ct => !thinLanding(c, partners.filter(p => p.cats.includes(c.slug) && (p.city === ct.slug || p.city === 'podmoskove')).length)).map(ct => u(catHref(c, ct.slug), 0.6))),
    ...partners.filter(p => !p.demo && !(p.ext && !p.claimed)).map(p => u(`/p/${p.slug}`, 0.5)),
  ]
}
