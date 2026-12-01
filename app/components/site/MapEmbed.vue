<script setup lang="ts">
// Google Maps loads only on explicit click (no cookie category needed before that).
const { t } = useI18n()
const { studio } = useStudio()
const loaded = ref(false)
</script>

<template>
  <div class="media-tile relative h-[360px] overflow-hidden rounded-lg border border-surface-container-highest bg-surface-container md:h-[420px]">
    <iframe
      v-if="loaded && studio.googleMapsEmbedUrl"
      :src="studio.googleMapsEmbedUrl"
      :title="t('media.map')"
      class="h-full w-full border-0"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    />
    <div v-else class="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <Icon name="material-symbols:location-on-outline" class="h-10 w-10 text-secondary" aria-hidden="true" />
      <div class="text-on-surface"><SiteAddress /></div>
      <template v-if="studio.googleMapsEmbedUrl">
        <button type="button" class="btn-secondary" @click="loaded = true">{{ t('media.mapLoad') }}</button>
        <p class="text-label-sm text-on-surface-variant">{{ t('media.mapNotice') }}</p>
      </template>
      <SiteTodo v-else :text="`${t('media.map')}: Google Maps embed URL`" />
    </div>
  </div>
</template>
