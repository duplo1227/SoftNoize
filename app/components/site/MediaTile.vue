<script setup lang="ts">
// Empty-state tile for media that does not exist yet (photos, video, gallery…).
// Never replaced with stock photos: real material only, with image consent (see 08).
const props = defineProps<{ kind: string, note?: string }>()
const { t } = useI18n()
const icons: Record<string, string> = {
  photos: 'material-symbols:photo-camera-outline',
  gallery: 'material-symbols:photo-library-outline',
  video: 'material-symbols:play-circle-outline',
  'voucher-preview': 'material-symbols:redeem-rounded',
  reviews: 'material-symbols:format-quote-outline',
  audio: 'material-symbols:graphic-eq-rounded',
}
</script>

<template>
  <div
    class="media-tile flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-outline-variant bg-surface-container p-8 text-center"
    :data-note="props.note"
    data-todo
  >
    <Icon :name="icons[props.kind] ?? icons.photos!" class="h-10 w-10 text-primary-container/60" aria-hidden="true" />
    <span class="text-label-md text-on-surface-variant">{{ t(`media.${props.kind}`) }}</span>
  </div>
</template>
