<script setup lang="ts">
// Legal page skeleton. Final texts come from Max after a legal check: never write them here.
const props = defineProps<{ kind: 'terms' | 'privacy' }>()
const { t, tm, rt } = useI18n()

usePageSeo({
  pageId: props.kind,
  title: t(`legal.${props.kind}.title`),
  description: t(`legal.${props.kind}.description`),
})

const sections = computed(() => (tm(`legal.${props.kind}.sections`) as unknown[]).map(s => rt(s as Parameters<typeof rt>[0])))
</script>

<template>
  <div>
    <section class="bg-surface-container-low py-space-xl">
      <div class="container-sn">
        <SiteBreadcrumbs class="mb-6" />
        <h1 class="font-serif text-headline-xl-mobile text-on-surface md:text-headline-xl">{{ t(`legal.${props.kind}.h1`) }}</h1>
      </div>
    </section>
    <section class="py-space-xl">
      <div class="container-sn max-w-3xl">
        <ol class="space-y-space-lg">
          <li v-for="(s, i) in sections" :key="i">
            <h2 class="font-serif text-headline-sm text-on-surface">{{ i + 1 }}. {{ s }}</h2>
            <p class="mt-2 text-body-md text-on-surface-variant"><SiteTodo :text="t('legal.placeholder')" /></p>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>
