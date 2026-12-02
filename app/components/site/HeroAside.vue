<script setup lang="ts">
// Side card in the hero for pages without a photo: gives every page a clear next step.
import type { PageId } from '~/config/routes'
import type { ProductId } from '~/config/studio'

const props = defineProps<{ pageId: PageId }>()

const { t } = useI18n()
const link = usePageLink()
const { products, formatPrice } = useStudio()
const { track } = useAnalytics()

const voucherFrom = computed(() =>
  Math.min(...(Object.keys(products) as ProductId[]).filter(id => products[id].voucher).map(id => products[id].price)),
)
const kind = computed(() => props.pageId === 'stage' ? 'stage' : props.pageId === 'voucher' ? 'voucher' : 'trial')
</script>

<template>
  <aside class="rounded-lg border border-surface-container-highest bg-surface p-6 shadow-float md:p-8">
    <!-- Package "Pierwsza scena" -->
    <template v-if="kind === 'stage'">
      <p class="text-label-sm uppercase text-secondary">{{ t('hero.stageNote') }}</p>
      <p class="mt-1 font-serif text-headline-sm text-on-surface">{{ t('products.stage.name') }}</p>
      <p class="mt-2 text-[16px] leading-relaxed text-on-surface-variant">{{ t('products.stage.includes') }}</p>
      <p class="mt-5 border-t border-surface-container-highest pt-5">
        <span class="font-serif text-[44px] font-semibold leading-none text-primary-container">{{ formatPrice(products.stage.price) }}</span>
        <span class="ml-1 text-body-md text-on-surface-variant">{{ t('price.currency') }}</span>
      </p>
      <NuxtLink :to="link('trial')" class="btn-primary mt-6 w-full" @click="track('cta_click', { cta_location: 'hero_aside' })">{{ t('cta.trial') }}</NuxtLink>
    </template>

    <!-- Voucher -->
    <template v-else-if="kind === 'voucher'">
      <Icon name="material-symbols:redeem-rounded" class="h-8 w-8 text-secondary" aria-hidden="true" />
      <p class="mt-3 font-serif text-headline-sm text-on-surface">{{ t('products.voucher.name') }}</p>
      <p class="mt-1 text-[16px] text-on-surface-variant">{{ t('products.voucher.includes') }}</p>
      <p class="mt-5 border-t border-surface-container-highest pt-5 font-serif text-[40px] font-semibold leading-none text-on-surface">
        {{ t('hero.voucherFrom', { price: formatPrice(voucherFrom) }) }}
      </p>
      <a href="#voucher-checkout" class="btn-primary mt-6 w-full" @click="track('cta_click', { cta_location: 'hero_aside' })">
        {{ t('voucher.buy') }}
        <Icon name="material-symbols:arrow-downward-rounded" class="h-5 w-5" aria-hidden="true" />
      </a>
    </template>

    <!-- Free trial lesson -->
    <template v-else>
      <p class="font-serif text-headline-sm text-on-surface">{{ t('hero.trialTitle') }}</p>
      <div class="mt-5 border-t border-surface-container-highest pt-5">
        <SiteLessonFacts />
      </div>
      <NuxtLink :to="link('trial')" class="btn-primary mt-6 w-full" @click="track('cta_click', { cta_location: 'hero_aside' })">{{ t('cta.trial') }}</NuxtLink>
    </template>
  </aside>
</template>
