<script setup lang="ts">
// Blog hub. While there are zero published articles: noindex and hidden from the menu (see 03).
import seo from '~~/content/seo-extra.json'
import type { Locale } from '~/config/routes'

const { t, locale } = useI18n()
const loc = locale.value as Locale
const collection = `blog_${loc}` as 'blog_pl' | 'blog_ru' | 'blog_uk'

const { data: articles } = await useAsyncData(`blog-${loc}`, () =>
  queryCollection(collection).where('draft', '=', false).order('date', 'DESC').all(),
)

usePageSeo({
  pageId: 'blog',
  title: seo.blog.title[loc],
  description: seo.blog.description[loc],
  noindex: !articles.value?.length,
})
</script>

<template>
  <div>
    <section class="bg-surface-container-low py-space-xl">
      <div class="container-sn">
        <SiteBreadcrumbs class="mb-6" />
        <h1 class="font-serif text-headline-xl-mobile text-on-surface md:text-headline-xl">{{ seo.blog.h1[loc] }}</h1>
      </div>
    </section>
    <section class="py-space-xl">
      <div class="container-sn">
        <p v-if="!articles?.length" class="text-body-md text-on-surface-variant">{{ t('blog.empty') }}</p>
        <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <NuxtLink v-for="a in articles" :key="a.path" :to="`${loc === 'pl' ? '' : `/${loc}`}/blog/${a.slug}`" class="card block hover:border-outline-variant">
            <h2 class="font-serif text-headline-sm text-on-surface">{{ a.h1 }}</h2>
            <p class="mt-2 text-[16px] text-on-surface-variant">{{ a.description }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
