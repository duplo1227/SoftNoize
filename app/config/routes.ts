// Single map of page ids -> per-locale paths (without the locale prefix).
// Used by nuxt.config (i18n customRoutes) and by components that link by page id.
// Keep in sync with mdreadme/03-sitemap-routing-i18n.md.

export const LOCALES = ['pl', 'ru', 'ua'] as const
export type Locale = (typeof LOCALES)[number]

export type PageId =
  | 'home' | 'vocal' | 'mix' | 'voice' | 'solfege' | 'prices' | 'trial' | 'stage'
  | 'voucher' | 'about' | 'reviews' | 'contact' | 'blog' | 'terms' | 'privacy'

/** Route name (= file in app/pages) and localized path per page id. */
export const PAGES: Record<PageId, { route: string, paths: Record<Locale, string> }> = {
  home: { route: 'index', paths: { pl: '/', ru: '/', ua: '/' } },
  vocal: { route: 'vocal', paths: { pl: '/wokal', ru: '/vokal', ua: '/vokal' } },
  mix: { route: 'mix', paths: { pl: '/spiew-mikstem', ru: '/vokal-mikst', ua: '/vokal-mikst' } },
  voice: { route: 'voice', paths: { pl: '/emisja-glosu', ru: '/postanovka-golosa', ua: '/postanovka-golosu' } },
  solfege: { route: 'solfege', paths: { pl: '/solfez', ru: '/solfedzhio', ua: '/solfedzhio' } },
  prices: { route: 'prices', paths: { pl: '/cennik', ru: '/ceny', ua: '/tsiny' } },
  trial: { route: 'trial', paths: { pl: '/lekcja-probna', ru: '/probnyy-urok', ua: '/probnyi-urok' } },
  stage: { route: 'stage', paths: { pl: '/pierwszy-wystep', ru: '/pervoe-vystuplenie', ua: '/pershyi-vystup' } },
  voucher: { route: 'voucher', paths: { pl: '/voucher', ru: '/sertifikat', ua: '/sertyfikat' } },
  about: { route: 'about', paths: { pl: '/o-mnie', ru: '/o-pedagoge', ua: '/pro-pedahoha' } },
  reviews: { route: 'reviews', paths: { pl: '/opinie', ru: '/otzyvy', ua: '/vidhuky' } },
  contact: { route: 'contact', paths: { pl: '/kontakt', ru: '/kontakty', ua: '/kontakty' } },
  blog: { route: 'blog', paths: { pl: '/blog', ru: '/blog', ua: '/blog' } },
  terms: { route: 'terms', paths: { pl: '/regulamin', ru: '/pravila', ua: '/pravyla' } },
  privacy: { route: 'privacy', paths: { pl: '/polityka-prywatnosci', ru: '/konfidencialnost', ua: '/konfidentsiinist' } },
}

/** Absolute site path for a page in a locale, e.g. ('vocal','ru') -> '/ru/vokal'. */
export function pagePath(id: PageId, locale: Locale): string {
  const p = PAGES[id].paths[locale]
  if (locale === 'pl') return p
  return p === '/' ? `/${locale}` : `/${locale}${p}`
}

/** Pages that are not ready for indexing yet (see 04: reviews, blog without articles). */
export const NOINDEX_PAGES: PageId[] = ['reviews', 'blog']
