<script setup lang="ts">
// Article template: title, date, reading time, TOC, optional video, trial CTA,
// related service page, Article + FAQPage schema. Articles with draft: true are not published.
// Translations are linked through `translationKey` (hreflang + language switcher).
import type { Locale, PageId } from '~/config/routes'

const { t, locale } = useI18n()
const loc = locale.value as Locale
const route = useRoute()
const link = usePageLink()
const setI18nParams = useSetI18nParams()
const collection = (l: Locale) => `blog_${l}` as 'blog_pl' | 'blog_ru' | 'blog_uk'

const { data: article } = await useAsyncData(`article-${loc}-${route.params.slug}`, () =>
  queryCollection(collection(loc)).where('slug', '=', String(route.params.slug)).where('draft', '=', false).first(),
)
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })

// Slugs of the translations for the language switcher / hreflang
const { data: translations } = await useAsyncData(`article-tr-${article.value.translationKey}`, async () => {
  const out: Partial<Record<Locale, string>> = {}
  for (const l of ['pl', 'ru', 'uk'] as Locale[]) {
    const a = await queryCollection(collection(l)).where('translationKey', '=', article.value!.translationKey).where('draft', '=', false).first()
    if (a) out[l] = a.slug
  }
  return out
})
setI18nParams(Object.fromEntries(Object.entries(translations.value ?? {}).map(([l, slug]) => [l, { slug }])))

usePageSeo({ pageId: 'blog', title: article.value.title, description: article.value.description, noindex: false })
useSchemaOrg([
  defineArticle({ headline: article.value.h1, description: article.value.description, datePublished: article.value.date }),
  ...(article.value.faq ?? []).map(f => defineQuestion({ name: f.q, acceptedAnswer: plainText(f.a) })),
])

const toc = computed(() => article.value?.body?.toc?.links ?? [])
const dateText = computed(() => new Intl.DateTimeFormat(loc === 'uk' ? 'uk-UA' : loc, { dateStyle: 'long' }).format(new Date(article.value!.date)))
</script>

<template>
  <article v-if="article">
    <header class="bg-surface-container-low py-space-xl">
      <div class="container-sn max-w-3xl">
        <h1 class="font-serif text-headline-xl-mobile text-on-surface md:text-headline-lg">{{ article.h1 }}</h1>
        <p class="mt-4 text-label-md text-on-surface-variant">
          <time :datetime="article.date">{{ dateText }}</time>
          <template v-if="article.readingMinutes"> · {{ t('blog.readingTime', { n: article.readingMinutes }) }}</template>
        </p>
      </div>
    </header>
    <div class="container-sn grid max-w-5xl gap-space-lg py-space-xl lg:grid-cols-[1fr_240px]">
      <div class="prose-sn">
        <SiteVideoLite v-if="article.video" :src="article.video" />
        <ContentRenderer :value="article" />
      </div>
      <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <nav v-if="toc.length" :aria-label="t('blog.toc')" class="card">
          <p class="mb-2 text-label-md uppercase">{{ t('blog.toc') }}</p>
          <ul class="space-y-2 text-[16px]">
            <li v-for="l in toc" :key="l.id"><a :href="`#${l.id}`" class="link-text">{{ l.text }}</a></li>
          </ul>
        </nav>
        <div class="card">
          <p class="mb-2 text-label-md uppercase">{{ t('blog.related') }}</p>
          <NuxtLink :to="link(article.relatedPage as PageId)" class="link-text">{{ t(`nav.${article.relatedPage}`) }}</NuxtLink>
        </div>
      </aside>
    </div>
    <SiteCtaBand />
  </article>
</template>
