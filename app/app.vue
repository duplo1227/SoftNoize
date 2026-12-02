<script setup lang="ts">
import { products, studio, teachers } from '~/config/studio'

const { t } = useI18n()
// hreflang (pl, ru, uk-UA for the /ua locale, x-default -> pl), canonical and <html lang>
const head = useLocaleHead({ dir: false, lang: true, seo: true })

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [...(head.value.link || [])],
  meta: [...(head.value.meta || [])],
  titleTemplate: (title?: string) => title || 'Soft Noize',
}))

// Site-wide MusicSchool (LocalBusiness subtype). Only confirmed values are output.
const a = studio.address
useSchemaOrg([
  defineLocalBusiness({
    '@type': ['LocalBusiness', 'MusicSchool'],
    'name': studio.name,
    'url': studio.url,
    'address': {
      streetAddress: a.street ? `${studio.venue}, ${a.street}` : studio.venue,
      postalCode: a.postcode ?? undefined,
      addressLocality: a.city,
      addressCountry: a.country,
    },
    'geo': studio.geo ? { latitude: studio.geo.lat, longitude: studio.geo.lng } : undefined,
    'telephone': studio.phone ?? undefined,
    'email': studio.email ?? undefined,
    'priceRange': studio.priceRange,
    'openingHours': studio.openingHours ?? undefined,
    'areaServed': 'Wrocław',
    'knowsLanguage': teachers[0]!.languages,
    'sameAs': Object.values(studio.socials).filter(Boolean) as string[],
    'description': t('brand.claim'),
    'makesOffer': undefined,
  } as Parameters<typeof defineLocalBusiness>[0]),
])
void products
</script>

<template>
  <div>
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-surface focus:px-4 focus:py-3 focus:shadow-float">
      {{ t('a11y.skip') }}
    </a>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <SiteLanguageBanner />
    <SiteCookieBanner />
  </div>
</template>
