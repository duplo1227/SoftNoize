<script setup lang="ts">
const props = defineProps<{ kind: 'whatsapp' | 'telegram' | 'viber', label?: string }>()
const pageType = useState<string>('pageType')
</script>

<template>
  <SiteMessengerChip :kind="props.kind" :label="props.label" variant="button" :location="`${pageType}_content`" />
</template>
