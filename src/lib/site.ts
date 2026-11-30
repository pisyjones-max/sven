export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'На районе'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  'https://uslug.platforma-msk.ru'
).replace(/\/$/, '')

export const TG_BOT = process.env.NEXT_PUBLIC_TG_BOT ?? ''
export const MAX_BOT = process.env.NEXT_PUBLIC_MAX_BOT ?? ''
