<script setup lang="ts">
const props = defineProps<{ variant?: 'default' | 'cta' | 'form' }>()
</script>

<template>
  <section v-if="props.variant === 'cta'" class="sn-cta bg-primary py-space-xl text-on-primary lg:py-24">
    <div class="mx-auto flex max-w-[900px] flex-col items-center px-margin-mobile text-center md:px-6">
      <slot />
    </div>
  </section>
  <section v-else class="sn-section py-space-xl">
    <div class="container-sn">
      <div class="sn-section-body prose-sn">
        <slot />
      </div>
    </div>
  </section>
</template>
