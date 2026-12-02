<script setup lang="ts">
defineProps<{ compact?: boolean }>()
const { t } = useI18n()
const link = usePageLink()
</script>

<template>
  <NuxtLink :to="link('home')" class="flex items-center gap-3 rounded" aria-label="Soft Noize">
    <span class="h-9 w-9 shrink-0 items-center justify-center rounded bg-primary-container/10 text-primary-container" :class="compact ? 'hidden sm:flex' : 'flex'">
      <Icon name="material-symbols:music-note-rounded" class="h-5 w-5" aria-hidden="true" />
    </span>
    <span>
      <span class="block font-serif text-xl font-bold leading-tight tracking-tight text-on-surface">Soft Noize</span>
      <span class="hidden text-[11px] font-medium sm:block uppercase tracking-wider text-on-surface-variant">{{ t('brand.tagline') }}</span>
    </span>
  </NuxtLink>
</template>
