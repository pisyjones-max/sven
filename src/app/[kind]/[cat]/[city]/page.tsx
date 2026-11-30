import { cache } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCategory, getCity, catHref, thinLanding } from '@/lib/catalog'
import { listPublicPartners, sortPartners } from '@/lib/store'
import { CatalogView } from '@/components/CatalogView'
import { searchPartners, paginate, cleanQ, cleanPage } from '@/lib/catalog-search'

export const revalidate = 60
type Q = { searchParams: Promise<{ q?: string | string[]; page?: string | string[] }> }
type P = { params: Promise<{ kind: string; cat: string; city: string }> } & Q

async function resolve(p: P['params']) {
  const { kind, cat, city } = await p
  const c = getCategory(cat)
  const ct = getCity(city)
  return c && ct && c.kind === kind ? { c, ct } : null
}

// Один запрос на рендер: общий для metadata и страницы
const cityPartners = cache(async (cat: string, city: string) =>
  sortPartners((await listPublicPartners()).filter(p => p.cats.includes(cat) && (p.city === city || p.city === 'podmoskove'))))

// Минимальная цена в ₽ из прайсов компаний (только точные суммы, «млн/тыс» пропускаем)
function minPrice(ps: Awaited<ReturnType<typeof cityPartners>>): number | undefined {
  const nums = ps.flatMap(p => [p.price, ...(p.items ?? []).map(i => i.price)])
    .filter((s): s is string => !!s && !/млн|тыс/i.test(s))
    .map(s => Number((s.match(/d[ds ]*/)?.[0] ?? '').replace(/D/g, '')))
    .filter(n => n > 0)
  return nums.length ? Math.min(...nums) : undefined
}

const plural = (n: number) => n % 10 === 1 && n % 100 !== 11 ? 'компания' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'компании' : 'компаний'

export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const r = await resolve(params)
  if (!r) return {}
  const all = await cityPartners(r.c.slug, r.ct.slug).catch(() => [])
  const price = minPrice(all)
  const title = `${r.c.h1} ${r.ct.in}${price ? ` от ${price.toLocaleString('ru-RU')} ₽` : ''} — ${all.length} ${plural(all.length)}, ответ в чате за час`
  return { title, description: `${title}. ${r.c.blurb}`, alternates: { canonical: catHref(r.c, r.ct.slug) }, robots: thinLanding(r.c, all.length) || process.env.SEED_DEMO === '1' || cleanQ((await searchParams).q) || cleanPage((await searchParams).page) > 1 ? { index: false, follow: true } : undefined }
}

export default async function CityPage({ params, searchParams }: P) {
  const r = await resolve(params)
  if (!r) notFound()
  const sp = await searchParams, q = cleanQ(sp.q)
  const all = await cityPartners(r.c.slug, r.ct.slug)
  const pg = paginate(searchPartners(all, q), cleanPage(sp.page))
  return <CatalogView cat={r.c} city={r.ct} partners={pg.items} q={q} page={pg.page} pages={pg.pages} found={pg.total} all={all.length} />
}
