import Link from 'next/link'
import { avatarSrc } from '@/lib/avatar'
import { Partner, avgRating } from '@/lib/store'
import { getCategory, getCity, ICON } from '@/lib/catalog'
import { Ph } from './Ph'
import { Stars } from './Stars'
import { TrustBadges } from './TrustBadges'

export function PartnerCard({ p }: { p: Partner }) {
  const main = getCategory(p.cats[0])
  return (
    <Link href={`/p/${p.slug}`} className="pcard">
      {avatarSrc(p)
        ? <div className="ph pcard-ph" role="img" aria-label={p.name} style={{ backgroundImage: `url(${avatarSrc(p)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        : <Ph seed={p.slug} icon={(main && ICON[main.slug]) || '🏠'} cat={main?.slug} className="pcard-ph" />}
      <div className="pcard-body">
        <b className="pcard-name">{p.name}{p.demo && <em className="badge">тест</em>}</b>
        <span className="muted small">{getCity(p.city)?.name}{p.since ? ` · с ${p.since} года` : ''}</span>
        {avgRating(p) !== null && <Stars value={avgRating(p)!} count={p.rCount} />}
        {p.ext?.reviews ? <span className="muted small">Яндекс Услуги: {p.ext.rating ? `★ ${p.ext.rating} · ` : ''}отзывов {p.ext.reviews}</span> : null}
        <TrustBadges p={p} compact />
        {p.price && <span className="price">{p.price}</span>}
        {p.loyalty && <span className="gift">🎁 Скидки постоянным клиентам до {Math.max(...p.loyalty.tiers.map(t => t.percent))}%</span>}
        {p.desc && <span className="pcard-desc">{p.desc.slice(0, 120)}{p.desc.length > 120 ? '…' : ''}</span>}
        <span className="tags">{p.cats.slice(0, 3).map(s => <i key={s}>{getCategory(s)?.title}</i>)}</span>
      </div>
      <span className="pcard-cta">{p.imported && !p.claimed ? 'Контакты →' : 'Написать →'}</span>
    </Link>
  )
}
