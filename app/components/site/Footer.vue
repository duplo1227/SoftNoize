<script setup lang="ts">
import type { PageId } from '~/config/routes'

const props = defineProps<{ minimal?: boolean }>()

const { t } = useI18n()
const link = usePageLink()
const { studio, messengers } = useStudio()
const { reopen } = useConsent()

const lessonPages: PageId[] = ['trial', 'vocal', 'mix', 'voice', 'solfege', 'stage', 'prices', 'voucher']
// Reviews link appears once that page launches (10+ real reviews, see 04).
const reviewsLive = false
const infoPages = computed<PageId[]>(() => ['about', 'contact', ...(reviewsLive ? ['reviews' as PageId] : []), 'terms', 'privacy'])

const socials = computed(() =>
  (Object.entries(studio.socials) as [string, string | null][])
    .filter(([, url]) => !!url)
    .map(([name, url]) => ({ name, url: url! })),
)
const socialLabels: Record<string, string> = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', telegram: 'Telegram', facebook: 'Facebook' }
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-surface-container-highest bg-surface-container text-on-surface">
    <div v-if="!props.minimal" class="container-sn grid grid-cols-1 gap-space-lg py-space-xl md:grid-cols-2 lg:grid-cols-4">
      <!-- Studio -->
      <div class="flex flex-col gap-space-sm">
        <span class="font-serif text-headline-sm text-primary-container">Soft Noize</span>
        <p class="text-[16px] leading-relaxed text-on-surface-variant">{{ t('brand.claim') }}</p>
        <SiteContactLine icon="material-symbols:location-on-outline" class="pt-2">
          <SiteAddress />
        </SiteContactLine>
      </div>

      <!-- Lessons -->
      <div class="flex flex-col gap-space-sm">
        <h2 class="border-b border-surface-container-highest pb-2 font-serif text-headline-sm">{{ t('footer.lessons') }}</h2>
        <ul class="flex flex-col">
          <li v-for="id in lessonPages" :key="id">
            <NuxtLink :to="link(id)" class="footer-link">{{ t(`nav.${id}`) }}</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="flex flex-col gap-space-sm">
        <h2 class="border-b border-surface-container-highest pb-2 font-serif text-headline-sm">{{ t('footer.contact') }}</h2>
        <div class="flex flex-col gap-3 text-[16px] text-on-surface-variant">
          <SiteContactLine icon="material-symbols:call-outline">
            <SitePhoneLink />
          </SiteContactLine>
          <div class="flex flex-wrap items-center gap-2">
            <SiteMessengerChip v-for="m in messengers" :key="m" :kind="m" location="footer" />
          </div>
          <SiteContactLine icon="material-symbols:mail-outline">
            <a v-if="studio.email" :href="`mailto:${studio.email}`" class="hover:text-primary-container">{{ studio.email }}</a>
            <SiteTodo v-else :text="t('todo.email')" />
          </SiteContactLine>
          <SiteContactLine icon="material-symbols:schedule-outline" class="border-t border-surface-container-highest pt-3">
            <span v-if="studio.openingHours">
              <template v-for="(h, i) in studio.openingHours" :key="h">{{ h }}<br v-if="i < studio.openingHours.length - 1"></template>
            </span>
            <SiteTodo v-else :text="t('todo.hours')" />
          </SiteContactLine>
        </div>
      </div>

      <!-- Info & social -->
      <div class="flex flex-col gap-space-sm">
        <h2 class="border-b border-surface-container-highest pb-2 font-serif text-headline-sm">{{ t('footer.info') }}</h2>
        <ul class="flex flex-col">
          <li v-for="id in infoPages" :key="id">
            <NuxtLink :to="link(id)" class="footer-link">{{ t(`nav.${id}`) }}</NuxtLink>
          </li>
          <li>
            <button type="button" class="footer-link" @click="reopen">{{ t('footer.cookieSettings') }}</button>
          </li>
          <li v-for="s in socials" :key="s.name">
            <a :href="s.url" target="_blank" rel="noopener" class="footer-link">{{ socialLabels[s.name] }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-surface-container-highest bg-surface-container-high py-space-md">
      <div class="container-sn flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p class="text-label-sm text-on-surface-variant">© {{ year }} Soft Noize. {{ t('footer.rights') }}</p>
        <div v-if="props.minimal" class="flex flex-wrap items-center gap-x-5 text-label-sm">
          <NuxtLink :to="link('terms')" class="footer-link min-h-11">{{ t('nav.terms') }}</NuxtLink>
          <NuxtLink :to="link('privacy')" class="footer-link min-h-11">{{ t('nav.privacy') }}</NuxtLink>
          <button type="button" class="footer-link min-h-11" @click="reopen">{{ t('footer.cookieSettings') }}</button>
        </div>
        <p v-else class="text-label-sm text-on-surface-variant">
          {{ t('footer.languages') }}
          <span class="font-semibold text-on-surface">Polski</span>, <span class="font-semibold text-on-surface" lang="ru">Русский</span>, <span class="font-semibold text-on-surface" lang="uk">Українська</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@reference "~/assets/css/main.css";
.footer-link {
  @apply flex min-h-12 items-center text-label-md text-on-surface-variant transition-colors hover:text-primary-container;
}
</style>
