import type { Locale, PageId } from '~/config/routes'

const COLLECTIONS = { pl: 'pages_pl', ru: 'pages_ru', ua: 'pages_ua' } as const

/**
 * Loads the copy for one page in the active locale.
 * Phase 2 (Storyblok) only needs to change this function.
 */
export async function usePage(pageId: PageId) {
  const { locale } = useI18n()
  const loc = locale.value as Locale
  const { data } = await useAsyncData(`page-${loc}-${pageId}`, () =>
    queryCollection(COLLECTIONS[loc]).path(`/${pageId}`).first(),
  )
  if (!data.value) {
    throw createError({ statusCode: 404, statusMessage: `Missing content: ${loc}/${pageId}` })
  }
  return data
}
