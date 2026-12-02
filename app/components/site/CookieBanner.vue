<script setup lang="ts">
// Custom consent banner: necessary / analytics / marketing, equal-weight buttons.
const { t } = useI18n()
const link = usePageLink()
const { state, bannerOpen, settingsOpen, save } = useConsent()

const analytics = ref(false)
const marketing = ref(false)
watch(settingsOpen, (open) => {
  if (open) {
    analytics.value = state.value.analytics
    marketing.value = state.value.marketing
  }
})
</script>

<template>
  <ClientOnly>
    <section
      v-if="bannerOpen"
      role="dialog"
      aria-labelledby="cookie-title"
      class="fixed inset-x-0 bottom-0 z-[60] p-3 md:bottom-4 md:left-auto md:right-4 md:max-w-[440px] md:p-0"
    >
      <div class="rounded-lg border border-surface-container-highest bg-surface p-space-md shadow-float md:p-6">
        <h2 id="cookie-title" class="font-serif text-headline-sm text-on-surface">{{ t('cookies.title') }}</h2>
        <p class="mt-2 text-[16px] leading-relaxed text-on-surface-variant">
          {{ t('cookies.text') }}
          {{ t('cookies.more') }} <NuxtLink :to="link('privacy')" class="link-text">{{ t('nav.privacy').toLowerCase() }}</NuxtLink>.
        </p>

        <fieldset v-if="settingsOpen" class="mt-4 space-y-3 border-t border-surface-container-highest pt-4">
          <legend class="sr-only">{{ t('cookies.settings') }}</legend>
          <label class="flex gap-3">
            <input type="checkbox" checked disabled class="mt-1 h-5 w-5 accent-primary-container">
            <span><strong class="block text-label-lg">{{ t('cookies.necessary') }}</strong><span class="text-[15px] text-on-surface-variant">{{ t('cookies.necessaryText') }}</span></span>
          </label>
          <label class="flex cursor-pointer gap-3">
            <input v-model="analytics" type="checkbox" class="mt-1 h-5 w-5 accent-primary-container">
            <span><strong class="block text-label-lg">{{ t('cookies.analytics') }}</strong><span class="text-[15px] text-on-surface-variant">{{ t('cookies.analyticsText') }}</span></span>
          </label>
          <label class="flex cursor-pointer gap-3">
            <input v-model="marketing" type="checkbox" class="mt-1 h-5 w-5 accent-primary-container">
            <span><strong class="block text-label-lg">{{ t('cookies.marketing') }}</strong><span class="text-[15px] text-on-surface-variant">{{ t('cookies.marketingText') }}</span></span>
          </label>
        </fieldset>

        <!-- Equal visual weight for all choices -->
        <div class="mt-5 grid grid-cols-3 gap-2">
          <button type="button" class="btn-secondary px-2 text-label-md" @click="save({ analytics: true, marketing: true })">{{ t('cookies.acceptAll') }}</button>
          <button type="button" class="btn-secondary px-2 text-label-md" @click="save({ analytics: false, marketing: false })">{{ t('cookies.reject') }}</button>
          <button v-if="!settingsOpen" type="button" class="btn-secondary px-2 text-label-md" @click="settingsOpen = true">{{ t('cookies.settings') }}</button>
          <button v-else type="button" class="btn-secondary px-2 text-label-md" @click="save({ analytics, marketing })">{{ t('cookies.save') }}</button>
        </div>
      </div>
    </section>
  </ClientOnly>
</template>
