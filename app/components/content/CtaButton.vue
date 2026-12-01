<script setup lang="ts">
// Bold bracketed CTA from the copy. "trial" links to the trial page,
// "scroll" jumps to the booking calendar (on the trial page), "voucher" to checkout.
const props = defineProps<{ label: string, action: 'trial' | 'scroll' | 'voucher' | 'submit' }>()

const link = usePageLink()
const { track } = useAnalytics()
const pageType = useState<string>('pageType')

const to = computed(() => {
  if (props.action === 'scroll') return '#booking'
  if (props.action === 'voucher') return '#voucher-checkout'
  return link('trial')
})

function onClick() {
  track('cta_click', { cta_location: `${pageType.value}_content`, cta_action: props.action })
}
</script>

<template>
  <NuxtLink v-if="props.action !== 'submit'" :to="to" class="btn-primary" @click="onClick">
    {{ props.label }}
    <Icon v-if="props.action === 'scroll'" name="material-symbols:arrow-downward-rounded" class="h-5 w-5" aria-hidden="true" />
  </NuxtLink>
</template>
