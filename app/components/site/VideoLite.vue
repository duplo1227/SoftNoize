<script setup lang="ts">
// Lite YouTube/Vimeo embed: thumbnail first, player loads on click only.
const props = defineProps<{ src: string, title?: string }>()
const { t } = useI18n()
const active = ref(false)

const yt = computed(() => props.src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1])
const vimeo = computed(() => props.src.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1])
const embed = computed(() => yt.value
  ? `https://www.youtube-nocookie.com/embed/${yt.value}?autoplay=1`
  : vimeo.value ? `https://player.vimeo.com/video/${vimeo.value}?autoplay=1` : props.src)
const thumb = computed(() => yt.value ? `https://i.ytimg.com/vi/${yt.value}/hqdefault.jpg` : null)
</script>

<template>
  <div class="relative aspect-video overflow-hidden rounded-lg border border-surface-container-highest bg-inverse-surface">
    <iframe v-if="active" :src="embed" :title="props.title || t('media.videoPlay')" class="h-full w-full border-0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen />
    <button v-else type="button" class="group absolute inset-0 flex items-center justify-center" :aria-label="props.title || t('media.videoPlay')" @click="active = true">
      <img v-if="thumb" :src="thumb" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover opacity-80">
      <span class="relative flex h-16 w-16 items-center justify-center rounded bg-primary-container text-on-primary group-hover:bg-primary">
        <Icon name="material-symbols:play-arrow-rounded" class="h-9 w-9" aria-hidden="true" />
      </span>
    </button>
  </div>
</template>
