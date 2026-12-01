<script setup lang="ts">
// Hero: H1 from SEO frontmatter (04 wins over copy), intro + CTAs from the copy.
const ctx = usePageContext()
const { t } = useI18n()

// Pages whose design shows a photo next to the hero; photos are pending (see 09).
const withVisual = computed(() => ['home', 'trial', 'stage', 'about'].includes(ctx.value.pageId))
const showCrumbs = computed(() => ctx.value.pageId !== 'home')
</script>

<template>
  <section class="relative overflow-hidden bg-surface-container-low py-space-xl lg:py-24">
    <div class="container-sn">
      <SiteBreadcrumbs v-if="showCrumbs" class="mb-6" />
      <div class="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12 lg:gap-space-xl">
        <div class="z-10 flex flex-col gap-6" :class="withVisual ? 'lg:col-span-7' : 'lg:col-span-9'">
          <span class="inline-flex w-fit items-center gap-2 rounded border border-surface-container-highest bg-surface-container px-3 py-1.5">
            <span class="h-2 w-2 rounded-sm bg-primary-container" aria-hidden="true" />
            <span class="text-label-sm uppercase text-on-surface-variant">{{ t('brand.tagline') }}</span>
          </span>
          <h1 class="font-serif text-headline-xl-mobile text-on-surface md:text-headline-xl">{{ ctx.h1 }}</h1>
          <div class="hero-body prose-sn max-w-2xl">
            <slot />
          </div>
        </div>
        <div v-if="withVisual" class="lg:col-span-5">
          <SiteMediaTile kind="photos" class="mx-auto h-[320px] max-w-[420px] lg:h-[440px] lg:max-w-none" />
        </div>
      </div>
    </div>
  </section>
</template>
