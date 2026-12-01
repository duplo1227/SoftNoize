<script setup lang="ts">
// Paid-ads landing page: landing layout, booking calendar inline, CTAs scroll to it.
definePageMeta({ layout: 'landing' })
useOfferSchema(['trial'])
</script>

<template>
  <ContentPage page-id="trial">
    <SiteBookingWidget />
  </ContentPage>
</template>
