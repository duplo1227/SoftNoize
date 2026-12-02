<script setup lang="ts">
// Once per session: on a PL page, if the browser prefers Russian or Ukrainian, offer the same page in that language.
// No automatic redirect (see 03).
import ru from '~~/i18n/locales/ru.json'
import ua from '~~/i18n/locales/ua.json'

const messages = { ru: ru.langBanner, ua: ua.langBanner }
const KEY = 'sn-lang-banner-dismissed'

const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const target = ref<'ru' | 'ua' | null>(null)

onMounted(() => {
  if (locale.value !== 'pl' || sessionStorage.getItem(KEY)) return
  for (const l of navigator.languages || [navigator.language]) {
    const code = l.toLowerCase().slice(0, 2)
    if (code === 'pl') return
    // browsers report Ukrainian as ISO 'uk'; the site locale is 'ua'
    if (code === 'uk') { target.value = 'ua'; return }
    if (code === 'ru') { target.value = 'ru'; return }
  }
})

function dismiss() {
  sessionStorage.setItem(KEY, '1')
  target.value = null
}
const to = computed(() => target.value ? { path: switchLocalePath(target.value), query: route.query } : '/')
</script>

<template>
  <div
    v-if="target"
    :lang="target"
    role="region"
    :aria-label="messages[target].text"
    class="fixed inset-x-3 top-24 z-[55] mx-auto flex max-w-xl flex-wrap items-center gap-3 rounded-lg border border-surface-container-highest bg-surface p-3 pl-4 shadow-float"
  >
    <Icon name="material-symbols:translate-rounded" class="h-5 w-5 text-secondary" aria-hidden="true" />
    <p class="flex-1 text-[16px] text-on-surface">{{ messages[target].text }}</p>
    <NuxtLink :to="to" class="btn-primary min-h-10 px-4 text-label-md" @click="dismiss">{{ messages[target].go }}</NuxtLink>
    <button type="button" class="inline-flex h-10 w-10 items-center justify-center rounded hover:bg-surface-container" :aria-label="messages[target].dismiss" @click="dismiss">
      <Icon name="material-symbols:close-rounded" class="h-5 w-5" aria-hidden="true" />
    </button>
  </div>
</template>
