<script setup lang="ts">
// Plum CTA band (design: final section of the home page), for pages without one in the copy.
const { t } = useI18n()
const link = usePageLink()
const { track } = useAnalytics()
</script>

<template>
  <section class="sn-cta bg-primary py-space-xl text-on-primary lg:py-24">
    <div class="mx-auto flex max-w-[900px] flex-col items-center px-margin-mobile text-center md:px-6">
      <h2>{{ t('cta.bandTitle') }}</h2>
      <p>{{ t('cta.bandText') }}</p>
      <p>
        <NuxtLink :to="link('trial')" class="btn-primary" @click="track('cta_click', { cta_location: 'cta_band' })">{{ t('cta.trial') }}</NuxtLink>
      </p>
    </div>
  </section>
</template>
