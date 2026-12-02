<script setup lang="ts">
const { t } = useI18n()
const link = usePageLink()
const pageId = useCurrentPageId()
</script>

<template>
  <nav :aria-label="t('a11y.breadcrumbs')">
    <ol class="flex flex-wrap items-center gap-2 text-label-sm text-on-surface-variant">
      <li><NuxtLink :to="link('home')" class="hover:text-primary-container">{{ t('nav.home') }}</NuxtLink></li>
      <li aria-hidden="true"><Icon name="material-symbols:chevron-right-rounded" class="h-4 w-4" /></li>
      <li aria-current="page" class="text-on-surface">{{ t(`nav.${pageId}`) }}</li>
    </ol>
  </nav>
</template>
