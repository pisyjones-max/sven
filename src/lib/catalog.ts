export type Kind = 'zastroyshchiki' | 'uslugi' | 'katalog'

export interface Category {
  slug: string
  kind: Kind
  title: string // для карточек и ссылок
  h1: string // «… в Раменском» подставляется к h1
  lead: number // стоимость лида, ₽ (для начисления)
  blurb: string
  hot?: boolean // быстрые ходовые услуги: с них начинаем
  months?: number[] // месяцы сезона, если нет, то круглый год
  peak?: number[] // пиковые месяцы
}

export const CATEGORIES: Category[] = [
  { slug: 'stroyat-i-prodayut', kind: 'zastroyshchiki', title: 'Строят и продают дома', h1: 'Застройщики: строят и продают дома', lead: 1500,
    blurb: 'Компании, которые сами возводят дома и продают их вместе с участком: коттеджные посёлки, готовые проекты, дома от застройщика.' },
  { slug: 'pod-zakaz', kind: 'zastroyshchiki', title: 'Строительство домов под заказ', h1: 'Строительство домов под заказ', lead: 1500,
    blurb: 'Строительные компании и бригады, которые строят дом по вашему проекту или по типовому проекту на вашем участке.' },
  { slug: 'gotovye-doma', kind: 'zastroyshchiki', title: 'Готовые дома и коттеджи', h1: 'Готовые дома и коттеджи на продажу', lead: 1000,
    blurb: 'Дома, которые уже построены и продаются: от дач до коттеджей с отделкой. Пишите продавцу напрямую.' },
  { slug: 'zabor', kind: 'uslugi', months: [3,4,5,6,7,8,9,10,11], peak: [4,5,6,9], title: 'Забор: установка и замена', h1: 'Установка и замена забора', lead: 300,
    blurb: 'Заборы из профнастила, штакетника, сетки и сварные: монтаж под ключ или замена старого.' },
  { slug: 'krovlya', kind: 'uslugi', months: [3,4,5,6,7,8,9,10], peak: [4,5,6], title: 'Кровля: монтаж и ремонт', h1: 'Монтаж и ремонт кровли', lead: 400,
    blurb: 'Монтаж кровли с нуля, ремонт протечек, замена покрытия, водостоки.' },
  { slug: 'garazh', kind: 'uslugi', months: [4,5,6,7,8,9,10], peak: [5,6,7,8], title: 'Гараж и навес', h1: 'Строительство гаража и навеса', lead: 400,
    blurb: 'Гаражи, навесы для авто и хозблоки: каркасные, из блоков и металлоконструкций.' },
  { slug: 'parkovka-plitka', kind: 'uslugi', months: [5,6,7,8,9,10], peak: [5,6,7,8], title: 'Парковка и дорожки плиткой', h1: 'Укладка плитки: парковка и дорожки', lead: 300,
    blurb: 'Мощение парковки, дорожек и площадок тротуарной плиткой с основанием и бордюрами.' },
  { slug: 'pokos-travy', kind: 'uslugi', months: [5,6,7,8,9], peak: [6,7,8], hot: true, title: 'Покос травы', h1: 'Покос травы и уход за участком', lead: 200,
    blurb: 'Покос травы триммером и косилкой, расчистка заросших участков.' },
  { slug: 'vyvoz-musora', kind: 'uslugi', peak: [4,5,6,9,10,11], hot: true, title: 'Вывоз мусора', h1: 'Вывоз строительного и бытового мусора', lead: 200,
    blurb: 'Вывоз мусора после строительства и уборки участка, контейнеры и газель.' },
  { slug: 'otkachka-septika', kind: 'uslugi', months: [3,4,5,6,7,8,9,10,11], peak: [4,5,9,10], hot: true, title: 'Откачка септиков', h1: 'Откачка септиков и выгребных ям', lead: 200,
    blurb: 'Откачка септиков, выгребных ям и очистных, выезд ассенизатора на участок.' },
  { slug: 'uborka-snega', kind: 'uslugi', months: [11,12,1,2,3], peak: [12,1,2], hot: true, title: 'Уборка снега', h1: 'Уборка снега и чистка крыш', lead: 200,
    blurb: 'Расчистка участка и подъездов от снега, чистка кровли от снега и наледи.' },
  { slug: 'uborka-uchastka', kind: 'uslugi', months: [4,5,6,9,10,11], peak: [4,5,10], hot: true, title: 'Уборка и расчистка участка', h1: 'Уборка и расчистка участка', lead: 200,
    blurb: 'Расчистка заросшего участка, вывоз веток и листвы, уборка территории после зимы или стройки.' },
  { slug: 'pomosch-sosedu', kind: 'uslugi', title: 'Помощь по соседству', h1: 'Помощь по соседству: любые поручения', lead: 0,
    blurb: 'Привезти или забрать, помочь по дому и на участке, отвезти человека: поручения, которые готов выполнить сосед или обычный человек рядом.' },
  { slug: 'spil-derevev', kind: 'uslugi', months: [10,11,12,1,2,3,4], peak: [11,12,1,2,3], hot: true, title: 'Спил деревьев', h1: 'Спил и удаление деревьев', lead: 300,
    blurb: 'Спил и удаление деревьев, обрезка веток, вывоз и распил на дрова.' },
  { slug: 'remont-i-stroitelstvo', kind: 'uslugi', title: 'Ремонт и строительство: другие работы', h1: 'Ремонт и строительство: мастера и бригады', lead: 0,
    blurb: 'Мастера и бригады по ремонту и строительству, чьих работ нет в быстрых услугах: антенны, бетон, алмазное сверление, альтернативная энергия и другое.' },
  { slug: 'raznoe', kind: 'katalog', title: 'Разное', h1: 'Разные услуги', lead: 0, blurb: 'Разные услуги: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'krasota', kind: 'katalog', title: 'Красота', h1: 'Услуги красоты', lead: 0, blurb: 'Услуги красоты: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'arenda', kind: 'katalog', title: 'Аренда', h1: 'Аренда', lead: 0, blurb: 'Аренда: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'hozyajstvo-i-uborka', kind: 'katalog', title: 'Хозяйство и уборка', h1: 'Хозяйство и уборка', lead: 0, blurb: 'Хозяйство и уборка: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'remont-avto', kind: 'katalog', title: 'Ремонт авто', h1: 'Ремонт автомобилей', lead: 0, blurb: 'Ремонт автомобилей: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'perevozki-i-kureryi', kind: 'katalog', title: 'Перевозки и курьеры', h1: 'Перевозки и курьерские услуги', lead: 0, blurb: 'Перевозки и курьерские услуги: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'dizajneryi', kind: 'katalog', title: 'Дизайнеры', h1: 'Услуги дизайнеров', lead: 0, blurb: 'Услуги дизайнеров: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'kompyuteryi-i-it', kind: 'katalog', title: 'Компьютеры и IT', h1: 'Компьютерная помощь и IT-услуги', lead: 0, blurb: 'Компьютерная помощь и IT-услуги: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'organizatsiya-meropriyatij', kind: 'katalog', title: 'Организация мероприятий', h1: 'Организация мероприятий', lead: 0, blurb: 'Организация мероприятий: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'foto-video-audio', kind: 'katalog', title: 'Фото, видео, аудио', h1: 'Фото, видео и аудио', lead: 0, blurb: 'Фото, видео и аудио: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'artistyi', kind: 'katalog', title: 'Артисты', h1: 'Артисты и ведущие', lead: 0, blurb: 'Артисты и ведущие: исполнители и компании Раменского района и Подмосковья.' },
  { slug: 'ohrana-i-detektivyi', kind: 'katalog', title: 'Охрана и детективы', h1: 'Охрана и детективные услуги', lead: 0, blurb: 'Охрана и детективные услуги: исполнители и компании Раменского района и Подмосковья.' },
]

export const KIND_LABEL: Record<Kind, { title: string; path: string }> = {
  zastroyshchiki: { title: 'Застройщики и дома', path: 'zastroyshchiki' },
  uslugi: { title: 'Услуги для дома', path: 'uslugi' },
  katalog: { title: 'Каталог исполнителей', path: 'katalog' }, // рубрики внешней базы (парсер): всё, что не входит в услуги для дома
}

export interface City { slug: string; name: string; in: string }
export const CITIES: City[] = [
  { slug: 'ramenskoe', name: 'Раменское', in: 'в Раменском' },
  { slug: 'zhukovskij', name: 'Жуковский', in: 'в Жуковском' },
  { slug: 'bronnicy', name: 'Бронницы', in: 'в Бронницах' },
  { slug: 'lyubercy', name: 'Люберцы', in: 'в Люберцах' },
  { slug: 'domodedovo', name: 'Домодедово', in: 'в Домодедове' },
  { slug: 'kolomna', name: 'Коломна', in: 'в Коломне' },
  { slug: 'voskresensk', name: 'Воскресенск', in: 'в Воскресенске' },
  { slug: 'egorevsk', name: 'Егорьевск', in: 'в Егорьевске' },
  { slug: 'podmoskove', name: 'Московская область', in: 'в Московской области' },
]

export const getCategory = (slug: string) => CATEGORIES.find(c => c.slug === slug)
export const getCity = (slug: string) => CITIES.find(c => c.slug === slug)
export const catsOfKind = (kind: Kind) => CATEGORIES.filter(c => c.kind === kind)
// Посадочные «услуга × город» с меньшим числом компаний: noindex и не в sitemap
export const MIN_LANDING_PARTNERS = 3
export const thinLanding = (c: Category, n: number) => (c.kind === 'uslugi' || c.kind === 'katalog') && n < MIN_LANDING_PARTNERS

export const catHref = (c: Category, citySlug?: string) =>
  `/${KIND_LABEL[c.kind].path}/${c.slug}${citySlug ? `/${citySlug}` : ''}`

export const ICON: Record<string, string> = {
  'stroyat-i-prodayut': '🏘️', 'pod-zakaz': '🏗️', 'gotovye-doma': '🏡', zabor: '🧱', krovlya: '🏠', garazh: '🚗',
  'parkovka-plitka': '🅿️', 'pokos-travy': '🌿', 'vyvoz-musora': '🚛', 'otkachka-septika': '🚰', 'uborka-snega': '❄️', 'uborka-uchastka': '🧹', 'spil-derevev': '🪓', 'pomosch-sosedu': '🤝',
}

// Услуги внутри раздела: сначала быстрые ходовые, потом остальные
export const catsOfKindSorted = (kind: Kind) => [...catsOfKind(kind)].sort((a, b) => Number(!!b.hot) - Number(!!a.hot))

// Что сейчас в сезоне: порядок быстрых услуг зависит от месяца
const SEASON: Record<'winter' | 'summer' | 'offseason', string[]> = {
  winter: ['uborka-snega', 'otkachka-septika', 'vyvoz-musora', 'spil-derevev', 'uborka-uchastka', 'pokos-travy'],
  summer: ['pokos-travy', 'uborka-uchastka', 'spil-derevev', 'vyvoz-musora', 'otkachka-septika', 'uborka-snega'],
  offseason: ['uborka-uchastka', 'otkachka-septika', 'vyvoz-musora', 'spil-derevev', 'uborka-snega', 'pokos-travy'],
}
export function hotNow(date = new Date()): Category[] {
  const m = date.getMonth() + 1
  const season = m >= 11 || m <= 3 ? 'winter' : m >= 5 && m <= 9 ? 'summer' : 'offseason'
  return SEASON[season].map(getCategory).filter((c): c is Category => !!c)
}
export const seasonTitle = (date = new Date()) => {
  const m = date.getMonth() + 1
  return m >= 11 || m <= 3 ? 'Зима: снег, септик, мусор' : m >= 5 && m <= 9 ? 'Лето: покос, участок, деревья' : 'Межсезонье: уборка участка, септик к зиме'
}

// Что актуально сейчас: месяц по Москве, сначала пиковые
export function activeNow(month?: number): Category[] {
  const m = month ?? Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Moscow', month: 'numeric' }).format(new Date()))
  const list = catsOfKind('uslugi').filter(c => !c.months || c.months.includes(m))
  const pk = (c: Category) => Number(!!c.peak?.includes(m))
  return list.map((c, i) => ({ c, i })).sort((a, b) => pk(b.c) - pk(a.c) || a.i - b.i).map(x => x.c)
}
