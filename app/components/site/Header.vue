<script setup lang="ts">
import type { PageId } from '~/config/routes'

const props = defineProps<{ minimal?: boolean }>()

const { t } = useI18n()
const link = usePageLink()
const route = useRoute()
const { track } = useAnalytics()
const pageId = useCurrentPageId()

const lessonPages: PageId[] = ['vocal', 'mix', 'voice', 'solfege']
// Blog appears only once articles exist (see 03).
const showBlog = false
const mainPages = computed<PageId[]>(() => ['prices', 'stage', 'voucher', 'about', ...(showBlog ? ['blog' as PageId] : [])])

const menuOpen = ref(false)
const lessonsOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false; lessonsOpen.value = false })

const isActive = (id: PageId) => pageId.value === id
const lessonsActive = computed(() => !!pageId.value && lessonPages.includes(pageId.value))

function trialClick(location: string) {
  track('cta_click', { cta_location: location })
}

function onDropdownKey(e: KeyboardEvent) {
  if (e.key === 'Escape') lessonsOpen.value = false
}
// Close when keyboard focus leaves the dropdown
function onDropdownFocusOut(e: FocusEvent) {
  const box = e.currentTarget as HTMLElement
  if (!box.contains(e.relatedTarget as Node | null)) lessonsOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-surface-container-highest bg-surface/95 backdrop-blur-md">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-margin-mobile md:px-6">
      <SiteLogo :compact="props.minimal" />

      <!-- Desktop navigation -->
      <nav v-if="!props.minimal" :aria-label="t('a11y.mainNav')" class="hidden items-center gap-6 xl:flex">
        <NuxtLink :to="link('home')" class="nav-link" :class="{ 'nav-active': isActive('home') }">{{ t('nav.home') }}</NuxtLink>
        <div class="relative" @mouseenter="lessonsOpen = true" @mouseleave="lessonsOpen = false" @keydown="onDropdownKey" @focusout="onDropdownFocusOut">
          <button
            type="button"
            class="nav-link flex items-center gap-1"
            :class="{ 'nav-active': lessonsActive }"
            :aria-expanded="lessonsOpen"
            aria-controls="lessons-menu"
            @click="lessonsOpen = !lessonsOpen"
          >
            {{ t('nav.lessons') }}
            <Icon name="material-symbols:expand-more-rounded" class="h-4 w-4" aria-hidden="true" />
          </button>
          <div v-show="lessonsOpen" id="lessons-menu" class="absolute left-0 top-full z-50 flex w-60 flex-col rounded-lg border border-surface-container-highest bg-surface py-2 shadow-float">
            <NuxtLink
              v-for="id in lessonPages"
              :key="id"
              :to="link(id)"
              class="px-4 py-2.5 text-[15px] text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
              :aria-current="isActive(id) ? 'page' : undefined"
            >
              {{ t(`nav.${id}`) }}
            </NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="id in mainPages" :key="id" :to="link(id)" class="nav-link" :class="{ 'nav-active': isActive(id) }">
          {{ t(`nav.${id}`) }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 md:gap-5">
        <SiteLangSwitcher class="hidden sm:flex" />
        <NuxtLink
          v-if="!props.minimal"
          :to="link('trial')"
          class="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded bg-primary-container px-3 text-[13px] font-semibold sm:px-4 sm:text-sm text-on-primary transition-colors hover:bg-primary md:px-5"
          @click="trialClick('header')"
        >
          {{ t('nav.trial') }}
        </NuxtLink>
        <SiteLangSwitcher v-if="props.minimal" class="flex sm:hidden" />
        <!-- Landing page: the only action is booking -->
        <a
          v-if="props.minimal"
          href="#booking"
          class="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded bg-primary-container px-3 text-[13px] font-semibold text-on-primary transition-colors hover:bg-primary sm:px-5 sm:text-sm"
          @click="trialClick('header_landing')"
        >
          {{ t('nav.pickTime') }}
        </a>
        <button
          v-if="!props.minimal"
          type="button"
          class="inline-flex h-12 w-12 items-center justify-center rounded text-on-surface hover:bg-surface-container xl:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'material-symbols:close-rounded' : 'material-symbols:menu-rounded'" class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="!props.minimal" v-show="menuOpen" id="mobile-menu" class="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-surface-container-highest bg-surface xl:hidden">
      <nav :aria-label="t('a11y.mainNav')" class="container-sn flex flex-col py-4">
        <NuxtLink :to="link('home')" class="mobile-link">{{ t('nav.home') }}</NuxtLink>
        <span class="mt-3 px-1 text-label-sm uppercase text-on-surface-variant">{{ t('nav.lessons') }}</span>
        <NuxtLink v-for="id in lessonPages" :key="id" :to="link(id)" class="mobile-link pl-4">{{ t(`nav.${id}`) }}</NuxtLink>
        <span class="my-2 border-t border-surface-container-highest" />
        <NuxtLink v-for="id in mainPages" :key="id" :to="link(id)" class="mobile-link">{{ t(`nav.${id}`) }}</NuxtLink>
        <NuxtLink :to="link('contact')" class="mobile-link">{{ t('nav.contact') }}</NuxtLink>
        <SiteLangSwitcher class="mt-4 w-fit sm:hidden" />
      </nav>
    </div>
  </header>
</template>

<style scoped>
@reference "~/assets/css/main.css";
.nav-link {
  @apply relative border-b-2 border-transparent px-1 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:text-on-surface;
}
.nav-active {
  @apply border-primary-container font-semibold text-on-surface;
}
.mobile-link {
  @apply flex min-h-12 items-center rounded px-1 text-body-md text-on-surface hover:bg-surface-container;
}
.router-link-exact-active.mobile-link {
  @apply font-semibold text-primary-container;
}
</style>
