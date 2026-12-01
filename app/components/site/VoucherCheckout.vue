<script setup lang="ts">
// Voucher purchase. With Stripe Price IDs in the data file, this starts Stripe
// Checkout (BLIK, Przelewy24, card) via a Netlify Function. Without them, it falls
// back to an order form (payment details + PDF sent by e-mail, see 02 Payments).
import { voucherCheckoutEnabled } from '~/config/studio'
import type { ProductId } from '~/config/studio'

const { t, locale } = useI18n()
const route = useRoute()
const { products, formatPrice } = useStudio()
const { track } = useAnalytics()

const online = voucherCheckoutEnabled()
const ids = (Object.keys(products) as ProductId[]).filter(id => products[id].voucher)
const initial = (route.query.voucher as ProductId) || 'lesson2h'
const product = ref<ProductId>(ids.includes(initial) ? initial : 'lesson2h')
watch(() => route.query.voucher, (v) => { if (v && ids.includes(v as ProductId)) product.value = v as ProductId })

const recipient = ref('')
const wishes = ref('')
const status = ref<'idle' | 'sending' | 'error'>('idle')
const result = computed(() => route.query.checkout as string | undefined)

async function checkout() {
  status.value = 'sending'
  const p = products[product.value]
  track('begin_checkout', { currency: 'PLN', value: p.price, items: [{ item_id: p.id, price: p.price }] })
  try {
    const res = await $fetch<{ url: string }>('/.netlify/functions/voucher-checkout', {
      method: 'POST',
      body: { productId: p.id, recipient: recipient.value, message: wishes.value, locale: locale.value, path: route.path, utm: utmSummary() },
    })
    window.location.href = res.url
  }
  catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section id="voucher-checkout" class="bg-surface-container py-space-xl" aria-labelledby="voucher-title">
    <div class="container-sn grid gap-space-lg lg:grid-cols-12">
      <div class="lg:col-span-5">
        <h2 id="voucher-title" class="h-section">{{ t('voucher.choose') }}</h2>
        <p v-if="result === 'success'" role="status" class="mt-4 rounded border border-surface-container-highest bg-surface p-5 text-body-md">
          <strong class="block font-serif text-headline-sm">{{ t('voucher.successTitle') }}</strong>
          {{ t('voucher.successText') }}
        </p>
        <p v-else-if="result === 'cancel'" role="status" class="mt-4 text-body-md text-on-surface-variant">{{ t('voucher.cancelText') }}</p>
        <p v-if="!online" class="mt-4 text-body-md text-on-surface-variant">{{ t('voucher.offlineNote') }}</p>
      </div>

      <div class="lg:col-span-7">
        <!-- Online checkout -->
        <form v-if="online" class="grid gap-5 rounded border border-surface-container-highest bg-surface-container-low p-space-md md:p-space-lg" @submit.prevent="checkout">
          <fieldset>
            <legend class="field-label">{{ t('voucher.choose') }}</legend>
            <div class="grid gap-2">
              <label v-for="id in ids" :key="id" class="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded border bg-surface px-4" :class="product === id ? 'border-primary-container' : 'border-surface-container-highest'">
                <span class="flex items-center gap-3">
                  <input v-model="product" type="radio" name="product" :value="id" class="h-5 w-5 accent-primary-container" @change="track('voucher_select', { item_id: id, value: products[id].price, currency: 'PLN' })">
                  {{ t(`products.${id}.name`) }}
                </span>
                <span class="font-semibold">{{ formatPrice(products[id].price) }} zł</span>
              </label>
            </div>
          </fieldset>
          <div>
            <label for="v-recipient" class="field-label">{{ t('voucher.recipient') }} *</label>
            <input id="v-recipient" v-model="recipient" required maxlength="60" class="field">
          </div>
          <div>
            <label for="v-wishes" class="field-label">{{ t('voucher.wishes') }}</label>
            <textarea id="v-wishes" v-model="wishes" maxlength="200" rows="3" class="field" />
          </div>
          <p v-if="status === 'error'" role="alert" class="rounded bg-error-container p-4 text-[16px] text-on-error-container">{{ t('voucher.error') }}</p>
          <button type="submit" class="btn-primary w-full sm:w-fit" :disabled="status === 'sending'">
            {{ status === 'sending' ? t('voucher.redirecting') : t('voucher.buy') }}
          </button>
        </form>

        <!-- Fallback: order by form -->
        <LeadForm v-else form-name="voucher-order" source="voucher">
          <template #extra>
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="vo-product" class="field-label">{{ t('voucher.choose') }}</label>
                <select id="vo-product" v-model="product" name="voucher_product" class="field">
                  <option v-for="id in ids" :key="id" :value="id">{{ t(`products.${id}.name`) }} — {{ formatPrice(products[id].price) }} zł</option>
                </select>
              </div>
              <div>
                <label for="vo-recipient" class="field-label">{{ t('voucher.recipient') }}</label>
                <input id="vo-recipient" v-model="recipient" name="voucher_recipient" maxlength="60" class="field">
              </div>
            </div>
          </template>
        </LeadForm>
      </div>
    </div>
  </section>
</template>
