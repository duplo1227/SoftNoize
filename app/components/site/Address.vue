<script setup lang="ts">
// NAP must match the Google Business Profile word for word.
const { t } = useI18n()
const { studio } = useStudio()
</script>

<template>
  <address class="not-italic">
    {{ studio.venue }},
    <template v-if="studio.address.street">{{ studio.address.street }}</template>
    <SiteTodo v-else :text="t('todo.address')" /><br>
    <template v-if="studio.address.postcode">{{ studio.address.postcode }}</template>
    <SiteTodo v-else :text="t('todo.postcode')" />
    {{ studio.address.city }}
  </address>
</template>
