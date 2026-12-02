<script setup lang="ts">
// Links to the same page in another language and keeps query params (UTM).
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()

const items = computed(() =>
  locales.value.map(l => ({
    code: l.code,
    name: l.name ?? l.code,
    // ISO language tag for lang/hreflang (the 'ua' locale is Ukrainian = 'uk')
    iso: (l.language ?? l.code).split('-')[0],
    to: { path: switchLocalePath(l.code) || '/', query: route.query },
  })),
)
</script>

<template>
  <nav :aria-label="t('a11y.language')" class="flex items-center rounded bg-surface-container p-1 text-xs font-semibold">
    <NuxtLink
      v-for="item in items"
      :key="item.code"
      :to="item.to"
      :hreflang="item.iso"
      :lang="item.iso"
      :aria-current="item.code === locale ? 'true' : undefined"
      :title="item.name"
      class="inline-flex min-h-8 min-w-9 items-center justify-center rounded-sm px-2.5 uppercase transition-colors"
      :class="item.code === locale ? 'bg-white text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'"
    >
      {{ item.code }}
    </NuxtLink>
  </nav>
</template>
