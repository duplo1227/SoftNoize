<script setup lang="ts">
const { t } = useI18n()
const link = usePageLink()
useSeoMeta({ title: `${t('notFound.title')} | Soft Noize`, robots: 'noindex, follow' })
</script>

<template>
  <section class="bg-surface-container-low py-space-xl lg:py-24">
    <div class="container-sn max-w-3xl text-center">
      <p class="eyebrow">404</p>
      <h1 class="mt-3 font-serif text-headline-xl-mobile text-on-surface md:text-headline-xl">{{ t('notFound.title') }}</h1>
      <p class="mx-auto mt-5 max-w-xl text-body-lg text-on-surface-variant">{{ t('notFound.text') }}</p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <NuxtLink :to="link('home')" class="btn-secondary">{{ t('notFound.home') }}</NuxtLink>
        <NuxtLink :to="link('trial')" class="btn-primary">{{ t('cta.trial') }}</NuxtLink>
      </div>
    </div>
  </section>
</template>
