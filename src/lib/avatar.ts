// Фото исполнителя из Яндекс Услуг: в базе ссылка без размера, отдаётся только вариант /orig
export function avatarSrc(p: { ext?: { avatar?: string } }): string | null {
  const a = p.ext?.avatar
  if (!a || !/^https:\/\/avatars\.mds\.yandex\.net[:/]/.test(a)) return null
  const u = a.replace(':443', '')
  return u.endsWith('/orig') ? u : `${u}/orig`
}

// Обложка работы из портфолио Яндекс Услуг: так же отдаётся только вариант /orig
export function portfolioCover(u?: string): string | null {
  if (!u || !/^https:\/\/avatars\.mds\.yandex\.net[:/]/.test(u)) return null
  const x = u.replace(':443', '')
  return x.endsWith('/orig') ? x : `${x}/orig`
}
