// Фото исполнителя: из Яндекс Услуг (отдаётся только вариант /orig) или с сайтов наших партнёров
const YA = /^https:\/\/avatars\.mds\.yandex\.net[:/]/
const OWN = /^https:\/\/(studio\.dvoretckaya\.ru|platforma-msk\.ru)\//

export function portfolioCover(u?: string): string | null {
  if (!u) return null
  if (OWN.test(u)) return u
  if (!YA.test(u)) return null
  const x = u.replace(':443', '')
  return x.endsWith('/orig') ? x : `${x}/orig`
}

export function avatarSrc(p: { ext?: { avatar?: string } }): string | null {
  return portfolioCover(p.ext?.avatar)
}
