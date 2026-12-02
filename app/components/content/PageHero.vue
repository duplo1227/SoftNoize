<script setup lang="ts">
// Hero: H1 from SEO frontmatter (04 wins over copy), intro + CTAs from the copy.
// Right column: photo stand-in (home/about/trial), nothing (prices), or a next-step card.
const ctx = usePageContext()
const { t } = useI18n()

const id = computed(() => ctx.value.pageId)
const aside = computed<'photo' | 'card' | 'none'>(() => {
  if (['home', 'about', 'trial'].includes(id.value)) return 'photo'
  if (id.value === 'prices') return 'none'
  return 'card'
})
const isHome = computed(() => id.value === 'home')
</script>

<template>
  <section class="relative overflow-hidden bg-surface-container-low py-space-xl lg:py-20">
    <div class="container-sn">
      <SiteBreadcrumbs v-if="!isHome" class="mb-6" />
      <div class="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12 lg:gap-space-xl">
        <div class="z-10 flex flex-col gap-6" :class="aside === 'none' ? 'lg:col-span-9' : 'lg:col-span-7'">
          <span v-if="isHome" class="inline-flex w-fit items-center gap-2 rounded border border-surface-container-highest bg-surface-container px-3 py-1.5">
            <span class="h-2 w-2 rounded-sm bg-primary-container" aria-hidden="true" />
            <span class="text-label-sm uppercase text-on-surface-variant">{{ t('brand.tagline') }}</span>
          </span>
          <h1 class="font-serif text-headline-xl-mobile text-on-surface md:text-headline-xl">{{ ctx.h1 }}</h1>
          <div class="hero-body prose-sn max-w-2xl">
            <slot />
          </div>
          <SiteLessonFacts v-if="id === 'trial'" variant="row" class="mt-2 max-w-2xl" />
        </div>
        <div v-if="aside === 'photo'" class="hidden md:block lg:col-span-5">
          <SiteBrandPanel class="mx-auto max-w-[460px] lg:max-w-none" />
        </div>
        <div v-else-if="aside === 'card'" class="lg:col-span-5 lg:pl-6">
          <SiteHeroAside :page-id="id" />
        </div>
      </div>
    </div>
  </section>
</template>
