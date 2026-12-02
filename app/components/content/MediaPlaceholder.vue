<script setup lang="ts">
// Media blocks described in the copy ("[Tu nagranie…]", "[Mapa Google]", …).
// The bracketed note is a developer instruction: kept in data-note, not shown to visitors.
const props = defineProps<{ kind: 'audio' | 'video' | 'gallery' | 'photos' | 'reviews' | 'map' | 'voucher-preview' }>()
const slots = useSlots()
const note = computed(() => {
  const nodes = slots.default?.() ?? []
  const text = (n: unknown): string => {
    const v = n as { children?: unknown }
    if (typeof v.children === 'string') return v.children
    if (Array.isArray(v.children)) return v.children.map(text).join('')
    return ''
  }
  return nodes.map(text).join(' ').trim()
})
</script>

<template>
  <SiteMapEmbed v-if="props.kind === 'map'" />
  <SiteAudioBeforeAfter v-else-if="props.kind === 'audio'" :note="note" />
  <SiteMediaTile v-else :kind="props.kind" :note="note" :class="props.kind === 'reviews' ? 'min-h-[140px]' : 'min-h-[220px]'" />
</template>
