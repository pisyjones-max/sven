import Link from 'next/link'
import { Category, City, CITIES, KIND_LABEL, catHref } from '@/lib/catalog'
import { Partner } from '@/lib/store'
import { PartnerCard } from './PartnerCard'
import { AdBanner } from './AdBanner'
import { plural } from './CatCard'
import { OrderWizard } from './OrderWizard'
import { jsonLd, faqSchema, breadcrumbs } from '@/lib/schema'

type View = { cat: Category; city?: City; partners: Partner[]; q?: string; page?: number; pages?: number; found?: number; all?: number }

export function CatalogView({ cat, city, partners, q = '', page = 1, pages = 1, found, all }: View) {
  const where = city ? ` ${city.in}` : ' в Подмосковье'
  const faq = [
    { q: `Как найти исполнителя: ${cat.title.toLowerCase()}${where}?`, a: `Выберите компанию в списке, откройте её страницу и напишите в чат. Ответ придёт на эту же страницу, регистрация не нужна.` },
    { q: 'Сколько это стоит?', a: 'Цена зависит от объёма и сроков. Опишите задачу в чате, и компания назовёт стоимость.' },
    { q: 'Кому платить?', a: 'Договор и оплата напрямую с исполнителем. Платформа только передаёт заявку.' },
  ]
  const path = catHref(cat, city?.slug)
  const href = (pg: number) => `${path}?${new URLSearchParams({ ...(q ? { q } : {}), ...(pg > 1 ? { page: String(pg) } : {}) }).toString()}`.replace(/\?$/, '')
  return (
    <>
      <script {...jsonLd(faqSchema(faq))} />
      <script {...jsonLd(breadcrumbs([
        { name: 'Главная', path: '/' },
        { name: KIND_LABEL[cat.kind].title, path: `/${KIND_LABEL[cat.kind].path}` },
        { name: cat.title, path: catHref(cat) },
        ...(city ? [{ name: city.name, path }] : []),
      ]))} />
      <p className="crumbs"><Link href="/">Главная</Link> / <Link href={`/${KIND_LABEL[cat.kind].path}`}>{KIND_LABEL[cat.kind].title}</Link></p>
      <div className="cat-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(11,27,58,.82),rgba(11,27,58,.25)),url(/cat/${cat.slug}.jpg),url(/ill/${cat.slug}.svg)` }}>
        <h1>{cat.h1}{where}</h1>
        <p>{cat.blurb}</p>
      </div>
      <div className="cat-grid">
        <div>
          {((all ?? 0) > 12 || q) && (
            <form method="get" action={path} className="catsearch">
              <input type="search" name="q" defaultValue={q} placeholder="Поиск по названию или специализации" aria-label="Поиск" maxLength={80} />
              <button className="btn sm" type="submit">Найти</button>
              {q && <Link className="btn ghost sm" href={path}>Сбросить</Link>}
            </form>
          )}
          {q && <p className="muted small">Найдено: {found ?? partners.length}{all ? ` из ${all}` : ''}</p>}
          {partners.length > 0 && <p className="muted small">{all ?? partners.length} {plural(all ?? partners.length)} · ответ в чате · без предоплаты</p>}
          {partners.length ? (
            <div className="plist">
              {partners.map((p, i) => (
                <div key={p.id} className="plist-i">
                  <PartnerCard p={p} />
                </div>
              ))}
              <AdBanner slot="wide" seed={`${path}-inline`} />
              {pages > 1 && (
                <nav className="pager" aria-label="Страницы">
                  {page > 1 ? <Link className="btn ghost sm" href={href(page - 1)} rel="prev">← Назад</Link> : <span />}
                  <span className="muted small">Страница {page} из {pages}</span>
                  {page < pages ? <Link className="btn ghost sm" href={href(page + 1)} rel="next">Дальше →</Link> : <span />}
                </nav>
              )}
            </div>
          ) : q ? (
            <div className="card empty"><h3>Ничего не нашлось по «{q}»</h3><p>Попробуйте другое слово или сбросьте поиск.</p><Link className="btn" href={path}>Показать всех</Link></div>
          ) : (
            <>
              <div className="card empty">
                <h3>Компаний в этом разделе пока нет</h3>
                <p>Вы {cat.kind === 'uslugi' ? 'исполнитель' : 'застройщик'}? Станьте первым: регистрация занимает минуту.</p>
                <Link className="btn" href="/partner/register">Стать партнёром</Link>
              </div>
              <AdBanner slot="wide" seed={`${path}-inline`} />
            </>
          )}
        </div>
        <aside className="cat-aside">
          <OrderWizard cat={cat.slug} city={city?.slug} title="Получить предложения" />
        </aside>
      </div>
      <h2>Другие районы</h2>
      <p className="links">{CITIES.filter(c => c.slug !== city?.slug).map(c => <Link key={c.slug} href={catHref(cat, c.slug)} className="pill">{c.name}</Link>)}</p>
      <h2>Частые вопросы</h2>
      {faq.map(f => <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
    </>
  )
}
