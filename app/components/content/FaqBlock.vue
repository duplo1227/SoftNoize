<script setup lang="ts">
// FAQ accordion from the page frontmatter. Emits FAQPage schema from the same data,
// so the visible text and the markup never drift apart.
const ctx = usePageContext()
const items = computed(() => ctx.value.faq ?? [])

useSchemaOrg([defineWebPage({ '@type': 'FAQPage' }), ...items.value.map(item => defineQuestion({
  name: item.q,
  acceptedAnswer: plainText(item.a),
}))])

const open = ref<number | null>(null)
const toggle = (i: number) => { open.value = open.value === i ? null : i }
</script>

<template>
  <section class="sn-faq py-space-xl">
    <div class="mx-auto max-w-[840px] px-margin-mobile md:px-6">
      <div class="mb-space-lg text-center [&_h2]:h-section">
        <slot />
      </div>
      <div class="flex flex-col gap-4">
        <div
          v-for="(item, i) in items"
          :key="i"
          class="rounded border bg-surface-container-low transition-colors duration-150"
          :class="open === i ? 'border-primary-container' : 'border-surface-container-highest'"
        >
          <h3 class="m-0">
            <button
              :id="`faq-q-${i}`"
              type="button"
              class="flex min-h-12 w-full items-center justify-between gap-4 p-5 text-left font-serif text-[19px] leading-snug text-on-surface"
              :aria-expanded="open === i"
              :aria-controls="`faq-a-${i}`"
              @click="toggle(i)"
            >
              <span>{{ item.q }}</span>
              <Icon
                name="material-symbols:expand-more-rounded"
                class="h-6 w-6 shrink-0 text-on-surface-variant transition-transform duration-200"
                :class="{ 'rotate-180': open === i }"
                aria-hidden="true"
              />
            </button>
          </h3>
          <div
            v-show="open === i"
            :id="`faq-a-${i}`"
            role="region"
            :aria-labelledby="`faq-q-${i}`"
            class="mx-5 border-t border-surface-container-highest pb-5 pt-4 text-[17px] leading-relaxed text-on-surface-variant"
          >
            <SiteInlineText :text="item.a" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
