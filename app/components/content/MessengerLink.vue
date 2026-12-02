<script setup lang="ts">
const props = defineProps<{ kind: 'whatsapp' | 'telegram' | 'viber', label?: string }>()
const pageId = useCurrentPageId()
</script>

<template>
  <SiteMessengerChip :kind="props.kind" :label="props.label" variant="button" :location="`${pageId}_content`" />
</template>
