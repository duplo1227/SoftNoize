<script setup lang="ts">
// Replaces the price tables from the copy. Every number comes from app/config/studio.ts.
import type { ProductId } from '~/config/studio'

const props = defineProps<{ variant: 'prices' | 'voucher' }>()

const { t } = useI18n()
const link = usePageLink()
const { products, price, formatPrice, studio } = useStudio()
const { track } = useAnalytics()

const priceIds: ProductId[] = ['trial', 'lesson1h', 'lesson2h', 'start', 'stage']
const voucherIds = computed(() => (Object.keys(products) as ProductId[]).filter(id => products[id].voucher))

useOfferSchema(props.variant === 'prices' ? priceIds : voucherIds.value)

function selectVoucher(id: ProductId) {
  track('voucher_select', { item_id: id, value: products[id].price, currency: 'PLN' })
}
</script>

<template>
  <div class="price-table not-prose">
    <!-- Prices page -->
    <div v-if="props.variant === 'prices'" class="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="id in priceIds"
        :key="id"
        class="flex flex-col justify-between rounded p-8"
        :class="products[id].featured
          ? 'relative border-2 border-primary-container bg-surface-container shadow-float lg:col-span-2'
          : 'border border-surface-container-highest bg-surface-container-low'"
      >
        <span
          v-if="products[id].featured"
          class="absolute -top-3 right-6 rounded bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-on-primary"
        >{{ t('price.featured') }}</span>
        <div>
          <h3 class="font-serif text-headline-md text-on-surface">{{ t(`products.${id}.name`) }}</h3>
          <p class="mb-6 mt-2 text-[16px] leading-relaxed text-on-surface-variant">
            {{ t(`products.${id}.includes`) }}<template v-if="products[id].validityWeeks !== undefined">,
              <SiteTodo v-if="!products[id].validityConfirmed" :text="products[id].validityWeeks ? t('price.validWeeks', { n: products[id].validityWeeks }) : t('todo.label')" />
              <template v-else>{{ t('price.validWeeks', { n: products[id].validityWeeks }) }}</template>
            </template>
          </p>
          <div class="flex flex-wrap items-baseline gap-x-2 border-t border-surface-container-highest pt-6">
            <template v-if="products[id].price === 0">
              <span class="font-serif text-[40px] font-semibold leading-none text-on-surface">{{ t('price.free') }}</span>
            </template>
            <template v-else>
              <span class="font-serif text-[44px] font-semibold leading-none" :class="products[id].featured ? 'text-primary-container' : 'text-on-surface'">{{ formatPrice(products[id].price) }}</span>
              <span class="text-body-md text-on-surface-variant">{{ t('price.currency') }}</span>
              <span v-if="id === 'start'" class="w-full pt-1 text-[15px] text-on-surface-variant">{{ t('price.perLesson', { price: formatPrice(price('startPerLesson')) }) }}</span>
            </template>
          </div>
        </div>
        <NuxtLink v-if="id === 'trial'" :to="link('trial')" class="btn-secondary mt-8 w-full" @click="track('cta_click', { cta_location: 'price_card' })">
          {{ t('nav.trial') }}
        </NuxtLink>
        <NuxtLink v-else-if="products[id].featured" :to="link('stage')" class="btn-primary mt-8 w-full sm:w-fit">
          {{ t('nav.stage') }}
        </NuxtLink>
      </article>

      <!-- Voucher row -->
      <article class="flex flex-col justify-between gap-4 rounded border border-surface-container-highest bg-surface-container-low p-8 md:col-span-2 md:flex-row md:items-center lg:col-span-3">
        <div>
          <h3 class="font-serif text-headline-md text-on-surface">{{ t('products.voucher.name') }}</h3>
          <p class="mt-1 text-[16px] text-on-surface-variant">{{ t('products.voucher.includes') }} — {{ t('price.asAbove') }}</p>
        </div>
        <NuxtLink :to="link('voucher')" class="btn-secondary shrink-0">{{ t('nav.voucher') }}</NuxtLink>
      </article>
    </div>

    <!-- Voucher page -->
    <div v-else class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <article
        v-for="id in voucherIds"
        :key="id"
        class="flex flex-col justify-between rounded p-7"
        :class="products[id].featured ? 'border-2 border-primary-container bg-surface-container' : 'border border-surface-container-highest bg-surface-container-low'"
      >
        <div>
          <h3 class="font-serif text-headline-sm text-on-surface">{{ t(`products.${id}.name`) }}</h3>
          <p class="mt-2 text-[16px] leading-relaxed text-on-surface-variant">{{ t(`products.${id}.voucherFor`) }}</p>
        </div>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-surface-container-highest pt-5">
          <span class="font-serif text-[36px] font-semibold leading-none text-on-surface">{{ formatPrice(products[id].price) }} <span class="font-sans text-body-md font-normal text-on-surface-variant">{{ t('price.currency') }}</span></span>
          <NuxtLink :to="{ hash: '#voucher-checkout', query: { voucher: id } }" class="btn-secondary" @click="selectVoucher(id)">{{ t('voucher.choose') }}</NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>
