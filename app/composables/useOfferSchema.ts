import type { ProductId } from '~/config/studio'

/** schema.org Offer nodes for products, all values from the data file. */
export function useOfferSchema(ids: ProductId[]) {
  const { t } = useI18n()
  const { products, studio } = useStudio()
  const route = useRoute()
  useSchemaOrg(ids.map(id => ({
    '@type': 'Offer',
    '@id': `${studio.url}${route.path}#offer-${id}`,
    'name': t(`products.${id}.name`),
    'description': t(`products.${id}.includes`),
    'price': products[id].price,
    'priceCurrency': 'PLN',
    'availability': 'https://schema.org/InStock',
    'url': `${studio.url}${route.path}`,
    'offeredBy': { '@id': `${studio.url}/#identity` },
  })))
}
