import { NextRequest, NextResponse } from 'next/server'
import { getPartnerBySlug, savePartner, createConv } from '@/lib/store'
import { kvGet, kvSet, kvDel, kvScanValues } from '@/lib/kv'
import { notifyClientMessage } from '@/lib/chat'

type Orphan = { id: string; cat: string; city: string; name: string; phone: string; text: string; at: number; sentTo?: string[] }

// /api/admin/approve-claim?key=ADMIN_KEY&id=<claimId>
// Подтверждает «Это моя компания»: ставит claimed, привязывает телефон заявителя и отдаёт исполнителю
// ожидающие заявки его рубрики (не старше 30 дней, не больше 20; одна заявка уходит не более чем трём компаниям).
export async function GET(req: NextRequest) {
  const key = process.env.ADMIN_KEY
  const q = req.nextUrl.searchParams
  if (!key || q.get('key') !== key) return NextResponse.json({ ok: false }, { status: 401 })
  const id = q.get('id') ?? ''
  const claim = await kvGet<{ slug: string; phone: string }>(`claim:${id}`)
  if (!claim) return NextResponse.json({ ok: false, error: 'no_claim' }, { status: 404 })
  const p = await getPartnerBySlug(claim.slug)
  if (!p || !p.imported) return NextResponse.json({ ok: false, error: 'no_partner' }, { status: 404 })
  const taken = await kvGet<string>(`pphone:${claim.phone}`)
  if (taken && taken !== p.id) return NextResponse.json({ ok: false, error: 'phone_taken' }, { status: 409 })

  if (!p.claimed) {
    p.claimed = true
    p.phone = claim.phone
    await savePartner(p)
    await kvSet(`pphone:${claim.phone}`, p.id)
  }

  const MONTH = 30 * 24 * 3600_000
  const orphans = (await kvScanValues<Orphan>('orphan:*')).map(([k, o]) => ({ k, o }))
    .filter(({ o }) => o && p.cats.includes(o.cat) && Date.now() - o.at < MONTH && !(o.sentTo ?? []).includes(p.id)
      && (!o.city || o.city === 'podmoskove' || p.city === 'podmoskove' || o.city === p.city))
    .sort((a, b) => b.o.at - a.o.at).slice(0, 20)
  for (const { k, o } of orphans) {
    const c = await createConv(p.id, o.name, o.phone, o.text, undefined, { cat: o.cat, reqId: o.id })
    try { await notifyClientMessage(c, o.text, true) } catch { /* уведомление не критично */ }
    const sentTo = [...(o.sentTo ?? []), p.id]
    if (sentTo.length >= 3) await kvDel(k)
    else await kvSet(k, { ...o, sentTo })
  }
  await kvDel(`claim:${id}`)
  return new NextResponse(null, { status: 302, headers: { Location: `/admin?key=${encodeURIComponent(key)}` } })
}
