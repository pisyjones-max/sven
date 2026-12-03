import Link from 'next/link'
import { CATEGORIES, KIND_LABEL, catHref, catsOfKindSorted, hotNow, activeNow } from '@/lib/catalog'
import { listPublicPartners } from '@/lib/store'
import { catStats } from '@/lib/catstats'
import { SearchBox } from '@/components/SearchBox'
import { OrderWizard } from '@/components/OrderWizard'
import { CatCard } from '@/components/CatCard'
import { Scroller } from '@/components/Scroller'
import { PartnerCard } from '@/components/PartnerCard'

export const revalidate = 60

export default async function Home() {
  const pub = await listPublicPartners().catch(() => [])
  const stats = catStats(pub)
  const feat = pub.filter(x => x.featured && x.featured.until > Date.now())
  // каталог исполнителей: считаем всех, включая импортированных (catStats берёт только подтверждённых)
  const kat = catsOfKindSorted('katalog').map(c => ({ c, n: pub.filter(p => p.cats.includes(c.slug)).length })).filter(x => x.n > 0)
  const hot = hotNow()
  let now = activeNow().slice(0, 6)
  if (now.length < 3) now = [...now, ...hot.filter(c => !now.some(n => n.slug === c.slug))].slice(0, Math.max(6, now.length)).slice(0, 6)
  const nowSlugs = new Set(now.map(c => c.slug))
  const others = catsOfKindSorted('uslugi').filter(c => !nowSlugs.has(c.slug))
  const card = (c: (typeof CATEGORIES)[number], tag?: string) => <CatCard key={c.slug} cat={c} count={stats[c.slug]?.count ?? 0} rating={stats[c.slug]?.rating ?? null} tag={tag} />
  return (
    <>
      <section className="hero">
        <div className="hero-art" aria-hidden>
          {hot.slice(0, 3).map((c, i) => <span key={c.slug} className={`hero-img hi-${i}`} style={{ backgroundImage: `url(/cat/${c.slug}.jpg), url(/ill/${c.slug}.svg)` }}><b>{c.title}</b></span>)}
        </div>
        <div className="hero-in">
          <span className="eyebrow">Подмосковье · мастер приедет быстро</span>
          <h1>Услуги для дома и участка в Подмосковье</h1>
          <p>Мастера вашего района отвечают в чате. Платите исполнителю напрямую, наличными или переводом, без предоплаты платформе.</p>
          <SearchBox />
          <ul className="trust">
            <li>Без регистрации</li>
            <li>Ответ в чате на сайте</li>
            <li>Платите исполнителю напрямую</li>
          </ul>
        </div>
      </section>

      {feat.length > 0 && (
        <section>
          <div className="sec-head">
            <h2>Партнёры</h2>
          </div>
          <Scroller>{feat.map(x => <PartnerCard key={x.id} p={x} />)}</Scroller>
        </section>
      )}

      <section>
        <div className="sec-head">
          <h2>Сейчас актуально</h2>
        </div>
        <Scroller>{now.map((c, i) => card(c, i === 0 ? 'Сейчас в сезоне' : undefined))}</Scroller>
      </section>


      <section className="band">
        <div className="band-text">
          <h2>Оставьте заявку, мастер перезвонит</h2>
          <p>Одна заявка уходит сразу нескольким компаниям вашего района. Они напишут в чат с ценой и временем приезда.</p>
          <ul className="ticks light">
            <li>Ответ обычно в течение часа</li>
            <li>Сравниваете цены в одном месте</li>
            <li>Ничего не платите за подбор</li>
          </ul>
        </div>
        <OrderWizard />
      </section>

      {others.length > 0 && (
        <section>
          <div className="sec-head">
            <h2>Ещё для дома</h2>
            <Link href={`/${KIND_LABEL.uslugi.path}`}>Все услуги →</Link>
          </div>
          <Scroller>{others.map(c => card(c))}</Scroller>
        </section>
      )}

      {kat.length > 0 && (
        <section>
          <div className="sec-head">
            <h2>Каталог исполнителей</h2>
            <Link href={`/${KIND_LABEL.katalog.path}`}>Весь каталог →</Link>
          </div>
          <Scroller>{kat.map(({ c, n }) => <CatCard key={c.slug} cat={c} count={n} rating={null} />)}</Scroller>
        </section>
      )}

      <section className="loy-home">
        <div>
          <h2>Постоянным клиентам скидки</h2>
          <p>Компании дают накопительные скидки. Заказы всех, кого вы подключили в кабинет по QR-коду, копятся вместе: родителям тоже скидка.</p>
        </div>
        <ul className="ticks">
          <li>Заказали, мастер подтвердил работу, заказ засчитан</li>
          <li>Родные заходят по QR-коду, без регистрации</li>
          <li>Прогресс скидки виден в «Моих заказах»</li>
        </ul>
      </section>

      <section>
        <h2>Как это работает</h2>
        <div className="steps3">
          <div><span>1</span><b>Выбираете</b><p>Услугу и район: септик, мусор, покос, снег.</p></div>
          <div><span>2</span><b>Пишете</b><p>В чат компании или одной заявкой сразу нескольким.</p></div>
          <div><span>3</span><b>Договариваетесь</b><p>Мастер называет цену и время, платите ему напрямую.</p></div>
        </div>
      </section>

      <section className="biz">
        <div>
          <h2>Вы мастер или компания?</h2>
          <p>Получайте заявки прямо в Telegram.</p>
          <ul className="ticks light">
            <li>Регистрация за 30 секунд: телефон и категория</li>
            <li>Заявки приходят в Telegram, отвечаете оттуда</li>
            <li>Платите только за принятые заявки</li>
          </ul>
        </div>
        <Link className="btn big" href="/partner/register">Начать получать заказы</Link>
      </section>

      <section>
        <div className="sec-head">
          <h2>Дома и застройщики</h2>
          <Link href={`/${KIND_LABEL.zastroyshchiki.path}`}>Все →</Link>
        </div>
        <Scroller>{catsOfKindSorted('zastroyshchiki').map(c => card(c))}</Scroller>
      </section>
    </>
  )
}
