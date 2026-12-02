<script setup lang="ts">
// Stand-in for the hero photo until real photos exist (never stock photos, see 08).
// Flat plum plane with a stave motif and the studio claim; the corner marker keeps it on the TODO radar.
const { t } = useI18n()
const services = ['vocal', 'mix', 'voice', 'solfege'] as const
</script>

<template>
  <div class="relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-lg bg-primary-container p-8 text-on-primary" data-todo>
    <!-- five-line stave -->
    <svg class="absolute inset-x-0 top-16 w-full text-on-primary/15" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width="1.2">
        <line x1="0" y1="5" x2="400" y2="5" /><line x1="0" y1="25" x2="400" y2="25" /><line x1="0" y1="45" x2="400" y2="45" />
        <line x1="0" y1="65" x2="400" y2="65" /><line x1="0" y1="85" x2="400" y2="85" />
      </g>
    </svg>
    <Icon name="material-symbols:music-note-rounded" class="absolute right-10 top-24 h-16 w-16 text-on-primary/25" aria-hidden="true" />
    <p class="relative font-serif text-[40px] leading-tight">Soft Noize</p>
    <ul class="relative mt-4 flex flex-col gap-1 font-serif text-[22px] italic text-primary-fixed">
      <li v-for="id in services" :key="id">{{ t(`nav.${id}`) }}</li>
    </ul>
    <p class="relative mt-6 text-label-sm uppercase tracking-widest text-primary-fixed">{{ t('brand.tagline') }}</p>
    <span class="absolute right-4 top-4 inline-flex items-center gap-1 rounded-sm border border-dashed border-on-primary/40 px-2 py-0.5 text-[11px] text-on-primary/80">
      <Icon name="material-symbols:photo-camera-outline" class="h-3.5 w-3.5" aria-hidden="true" />
      {{ t('hero.photoPending') }}
    </span>
  </div>
</template>
