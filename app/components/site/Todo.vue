<script setup lang="ts">
// Visible placeholder for an unconfirmed fact (see mdreadme/09). Never ship without review.
defineProps<{ text?: string }>()
</script>

<template>
  <mark
    class="rounded-sm border border-dashed border-secondary bg-secondary-fixed/60 px-1.5 py-0.5 text-[0.9em] font-normal text-on-surface not-italic"
    data-todo
  >[<slot>{{ text }}</slot>]</mark>
</template>
