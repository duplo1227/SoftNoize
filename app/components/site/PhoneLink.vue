<script setup lang="ts">
const { t } = useI18n()
const { studio } = useStudio()
const { track } = useAnalytics()
</script>

<template>
  <a
    v-if="studio.phone"
    :href="`tel:${studio.phone.replace(/\s/g, '')}`"
    class="font-semibold text-on-surface hover:text-primary-container"
    @click="track('phone_click')"
  >{{ studio.phone }}</a>
  <SiteTodo v-else :text="t('todo.phone')" />
</template>
