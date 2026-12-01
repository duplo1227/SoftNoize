// Single map of page ids -> per-locale paths (without the locale prefix).
// Used by nuxt.config (i18n customRoutes) and by components that link by page id.
// Keep in sync with mdreadme/03-sitemap-routing-i18n.md.

export const LOCALES = ['pl', 'ru', 'uk'] as const
export type Locale = (typeof LOCALES)[number]

export type PageId =
  | 'home' | 'vocal' | 'mix' | 'voice' | 'solfege' | 'prices' | 'trial' | 'stage'
  | 'voucher' | 'about' | 'reviews' | 'contact' | 'blog' | 'terms' | 'privacy'

/** Route name (= file in app/pages) and localized path per page id. */
export const PAGES: Record<PageId, { route: string, paths: Record<Locale, string> }> = {
  home: { route: 'index', paths: { pl: '/', ru: '/', uk: '/' } },
  vocal: { route: 'vocal', paths: { pl: '/wokal', ru: '/vokal', uk: '/vokal' } },
  mix: { route: 'mix', paths: { pl: '/spiew-mikstem', ru: '/vokal-mikst', uk: '/vokal-mikst' } },
  voice: { route: 'voice', paths: { pl: '/emisja-glosu', ru: '/postanovka-golosa', uk: '/postanovka-golosu' } },
  solfege: { route: 'solfege', paths: { pl: '/solfez', ru: '/solfedzhio', uk: '/solfedzhio' } },
  prices: { route: 'prices', paths: { pl: '/cennik', ru: '/ceny', uk: '/tsiny' } },
  trial: { route: 'trial', paths: { pl: '/lekcja-probna', ru: '/probnyy-urok', uk: '/probnyi-urok' } },
  stage: { route: 'stage', paths: { pl: '/pierwszy-wystep', ru: '/pervoe-vystuplenie', uk: '/pershyi-vystup' } },
  voucher: { route: 'voucher', paths: { pl: '/voucher', ru: '/sertifikat', uk: '/sertyfikat' } },
  about: { route: 'about', paths: { pl: '/o-mnie', ru: '/o-pedagoge', uk: '/pro-pedahoha' } },
  reviews: { route: 'reviews', paths: { pl: '/opinie', ru: '/otzyvy', uk: '/vidhuky' } },
  contact: { route: 'contact', paths: { pl: '/kontakt', ru: '/kontakty', uk: '/kontakty' } },
  blog: { route: 'blog', paths: { pl: '/blog', ru: '/blog', uk: '/blog' } },
  terms: { route: 'terms', paths: { pl: '/regulamin', ru: '/pravila', uk: '/pravyla' } },
  privacy: { route: 'privacy', paths: { pl: '/polityka-prywatnosci', ru: '/konfidencialnost', uk: '/konfidentsiinist' } },
}

/** Absolute site path for a page in a locale, e.g. ('vocal','ru') -> '/ru/vokal'. */
export function pagePath(id: PageId, locale: Locale): string {
  const p = PAGES[id].paths[locale]
  if (locale === 'pl') return p
  return p === '/' ? `/${locale}` : `/${locale}${p}`
}

/** Pages that are not ready for indexing yet (see 04: reviews, blog without articles). */
export const NOINDEX_PAGES: PageId[] = ['reviews', 'blog']
