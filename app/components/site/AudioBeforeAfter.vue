<script setup lang="ts">
// Lightweight before/after player on <audio>, no autoplay (see 02 Media).
// `recordings` are empty until real, consented recordings exist; then the
// placeholder disappears. Anonymous mode: caption with initials only.
export interface Recording {
  src: string
  /** e.g. "Przed: pierwsza lekcja" */
  caption: string
}

const props = defineProps<{ recordings?: Recording[], title?: string, note?: string }>()
const { t } = useI18n()
const { track } = useAnalytics()

const audio = ref<HTMLAudioElement[]>([])
const playing = ref<number | null>(null)
const progress = ref<number[]>([])

function toggle(i: number) {
  const el = audio.value[i]
  if (!el) return
  audio.value.forEach((a, j) => { if (j !== i) a.pause() })
  if (el.paused) {
    el.play()
    playing.value = i
    track('audio_play', { recording: props.recordings?.[i]?.caption })
  }
  else {
    el.pause()
    playing.value = null
  }
}
function onTime(i: number) {
  const el = audio.value[i]
  if (el?.duration) progress.value[i] = (el.currentTime / el.duration) * 100
}
</script>

<template>
  <div class="media-tile" :class="props.recordings?.length ? 'rounded border border-surface-container-highest bg-surface p-6 sm:p-8' : ''" :data-note="props.note">
    <h3 v-if="props.title" class="mb-6 border-b border-surface-container-highest pb-4 font-serif text-[20px] text-on-surface">{{ props.title }}</h3>
    <template v-if="props.recordings?.length">
      <div v-for="(r, i) in props.recordings" :key="r.src" class="mb-5 last:mb-0">
        <p class="mb-2 text-label-md" :class="i === 0 ? 'text-secondary' : 'text-primary-container'">{{ r.caption }}</p>
        <div class="flex items-center gap-4 rounded border border-surface-container-highest bg-surface-container-low p-3">
          <button
            type="button"
            class="flex h-12 w-12 items-center justify-center rounded bg-primary-container text-on-primary hover:bg-primary"
            :aria-label="`${playing === i ? t('media.pause') : t('media.play')}: ${r.caption}`"
            @click="toggle(i)"
          >
            <Icon :name="playing === i ? 'material-symbols:pause-rounded' : 'material-symbols:play-arrow-rounded'" class="h-6 w-6" aria-hidden="true" />
          </button>
          <div class="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-highest">
            <div class="h-full bg-secondary" :style="{ width: `${progress[i] ?? 0}%` }" />
          </div>
          <audio ref="audio" :src="r.src" preload="none" @timeupdate="onTime(i)" @ended="playing = null" />
        </div>
      </div>
    </template>
    <!-- Empty state: same shape as the design's audio row, disabled -->
    <div v-else class="flex items-center gap-4 rounded border border-dashed border-outline-variant bg-surface p-4" data-todo>
      <span class="flex h-12 w-12 items-center justify-center rounded bg-surface-container-highest text-on-surface-variant" aria-hidden="true">
        <Icon name="material-symbols:play-arrow-rounded" class="h-6 w-6" />
      </span>
      <div class="flex-1">
        <span class="block text-label-md text-on-surface-variant">{{ t('media.audio') }}</span>
        <div class="mt-2 h-2 rounded-full bg-surface-container-highest" />
      </div>
    </div>
  </div>
</template>
