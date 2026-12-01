<script setup lang="ts">
// Renders short text with [label](url) links and [placeholder] markers.
const props = defineProps<{ text: string }>()
const segments = computed(() => parseInline(props.text))
</script>

<template>
  <span>
    <template v-for="(s, i) in segments" :key="i">
      <NuxtLink v-if="s.type === 'link'" :to="s.href" class="link-text">{{ s.value }}</NuxtLink>
      <SiteTodo v-else-if="s.type === 'todo'" :text="s.value" />
      <template v-else>{{ s.value }}</template>
    </template>
  </span>
</template>
