<script setup lang="ts">
defineProps<{ icon: string }>()
</script>

<template>
  <div class="flex items-start gap-2">
    <Icon :name="icon" class="mt-1 h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden="true" />
    <div><slot /></div>
  </div>
</template>
