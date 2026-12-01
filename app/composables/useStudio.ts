import { messengersByLocale, priceOf, products, studio, teachers } from '~/config/studio'
import type { PriceId, ProductId } from '~/config/studio'
import { pagePath } from '~/config/routes'
import type { Locale, PageId } from '~/config/routes'

/**
 * Read access to the studio data file. Components never import the config
 * directly, so the source can move to a CMS (phase 2) by changing only this layer.
 */
export function useStudio() {
  const { locale } = useI18n()
  const loc = computed(() => locale.value as Locale)

  const formatPrice = (value: number) =>
    new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 }).format(value).replace(/ /g, ' ')

  const price = (id: PriceId) => priceOf(id)

  const messengerUrl = (kind: keyof typeof studio.messengers) => studio.messengers[kind]

  const messengers = computed(() => messengersByLocale[loc.value])

  const teacher = teachers[0]!

  const addressLine = computed(() => {
    const a = studio.address
    if (!a.street || !a.postcode) return null
    return `${studio.venue}, ${a.street}, ${a.postcode} ${a.city}`
  })

  return {
    studio,
    products,
    teacher,
    teachers,
    price,
    formatPrice,
    messengerUrl,
    messengers,
    addressLine,
    productIds: Object.keys(products) as ProductId[],
  }
}

/** Localized path for a page id in the active locale. */
export function usePageLink() {
  const { locale } = useI18n()
  return (id: PageId, loc?: Locale) => pagePath(id, (loc ?? locale.value) as Locale)
}
