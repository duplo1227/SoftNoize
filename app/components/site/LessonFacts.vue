<script setup lang="ts">
// Trial-lesson facts from the data file: price, duration, format, languages (+ place).
// "row" = chips under the hero CTA (design: trial page), "list" = stacked in cards.
const props = withDefaults(defineProps<{ variant?: 'row' | 'list', withPlace?: boolean }>(), { variant: 'list' })

const { t } = useI18n()
const { products, teacher } = useStudio()

// ISO teaching languages -> labels people use (Ukrainian shown as UA)
const langLabel: Record<string, string> = { pl: 'PL', uk: 'UA', ru: 'RU' }
const facts = computed(() => [
  { icon: 'material-symbols:sell-outline', label: t('facts.price'), value: t('price.free') },
  { icon: 'material-symbols:schedule-outline', label: t('facts.duration'), value: t('facts.about', { n: products.trial.lessonMinutes }) },
  { icon: 'material-symbols:person-outline', label: t('facts.format'), value: t('facts.oneOnOne') },
  { icon: 'material-symbols:translate-rounded', label: t('facts.languages'), value: teacher.languages.map(l => langLabel[l]).join(' · ') },
])
</script>

<template>
  <dl v-if="props.variant === 'row'" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
    <div v-for="f in facts" :key="f.label" class="rounded border border-surface-container-highest bg-surface px-4 py-3">
      <dt class="text-label-sm uppercase text-on-surface-variant">{{ f.label }}</dt>
      <dd class="mt-1 font-serif text-[20px] leading-tight text-on-surface">{{ f.value }}</dd>
    </div>
  </dl>
  <dl v-else class="flex flex-col gap-4">
    <div v-for="f in facts" :key="f.label" class="flex items-start gap-3">
      <Icon :name="f.icon" class="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
      <div>
        <dt class="text-label-sm uppercase text-on-surface-variant">{{ f.label }}</dt>
        <dd class="text-[17px] text-on-surface">{{ f.value }}</dd>
      </div>
    </div>
    <div v-if="props.withPlace" class="flex items-start gap-3">
      <Icon name="material-symbols:location-on-outline" class="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
      <div>
        <dt class="text-label-sm uppercase text-on-surface-variant">{{ t('facts.place') }}</dt>
        <dd class="text-[17px] text-on-surface"><SiteAddress /></dd>
      </div>
    </div>
  </dl>
</template>
