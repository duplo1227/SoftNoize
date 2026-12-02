<script setup lang="ts">
// Booking wrapper. Pages only use <SiteBookingWidget>; switching the provider
// (Cal.com now, own booking system later) never touches page code.
// Cal.com is click-to-load: nothing is requested from cal.com before the click.
const props = withDefaults(defineProps<{ provider?: 'calcom' | 'form' }>(), { provider: 'calcom' })

const { t, locale } = useI18n()
const { track } = useAnalytics()
const config = useRuntimeConfig().public

const calLink = computed(() => config.calLink as string)
const useCal = computed(() => props.provider === 'calcom' && !!calLink.value)
const state = ref<'idle' | 'loading' | 'ready'>('idle')
const container = ref<HTMLElement | null>(null)

type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean, ns?: Record<string, unknown>, q?: unknown[] }
declare global { interface Window { Cal?: CalFn } }

function loadCal() {
  if (state.value !== 'idle') return
  state.value = 'loading'
  track('booking_start', { provider: 'calcom' })

  // Official Cal.com embed loader (inline)
  ;(function (C: Window, A: string, L: string) {
    const p = (a: { q: unknown[] }, ar: unknown) => { a.q.push(ar) }
    const d = C.document
    C.Cal = C.Cal || (function (...args: unknown[]) {
      const cal = C.Cal as CalFn & { q: unknown[], ns: Record<string, CalFn & { q: unknown[] }> }
      if (!cal.loaded) {
        cal.ns = {}
        cal.q = cal.q || []
        const s = d.createElement('script')
        s.src = A
        d.head.appendChild(s)
        cal.loaded = true
      }
      if (args[0] === L) {
        const api = function (...a: unknown[]) { p(api as unknown as { q: unknown[] }, a) } as CalFn & { q: unknown[] }
        const namespace = args[1] as string
        api.q = api.q || []
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api
          p(cal.ns[namespace]!, args)
          p(cal, ['initNamespace', namespace])
        }
        else p(cal, args)
        return
      }
      p(cal, args)
    }) as CalFn
  })(window, 'https://app.cal.com/embed/embed.js', 'init')

  const Cal = window.Cal!
  Cal('init', 'trial', { origin: 'https://cal.com' })
  const ns = (Cal as unknown as { ns: Record<string, CalFn> }).ns.trial!
  ns('inline', {
    elementOrSelector: container.value,
    calLink: calLink.value,
    layout: 'month_view',
    // utm_* as separate keys: Cal.com stores them with the booking (source + language tracking)
    config: { locale: locale.value === 'ua' ? 'uk' : locale.value, ...getUtm() },
  })
  ns('ui', { hideEventTypeDetails: false, layout: 'month_view', cssVarsPerTheme: { light: { 'cal-brand': '#7d3c53' } } })
  ns('on', {
    action: 'bookingSuccessful',
    callback: () => track('booking_complete', { provider: 'calcom' }),
  })
  ns('on', { action: 'linkReady', callback: () => { state.value = 'ready' } })
}
</script>

<template>
  <section id="booking" class="bg-surface-container py-space-xl" aria-labelledby="booking-title">
    <div class="container-sn">
      <div class="mx-auto max-w-3xl text-center">
        <h2 id="booking-title" class="h-section">{{ t('booking.title') }}</h2>
        <p class="mt-3 text-body-md text-on-surface-variant">{{ useCal ? t('booking.text') : t('booking.formText') }}</p>
      </div>

      <!-- Design: summary panel left, calendar / form right -->
      <div class="mt-space-lg grid overflow-hidden rounded-lg border border-surface-container-highest bg-surface shadow-float lg:grid-cols-12">
        <aside class="border-b border-surface-container-highest bg-surface-container-low p-6 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
          <p class="text-label-sm uppercase text-secondary">{{ t('booking.summary') }}</p>
          <p class="mb-6 mt-1 font-serif text-headline-sm text-on-surface">{{ t('products.trial.name') }}</p>
          <SiteLessonFacts with-place />
        </aside>

        <div class="p-5 md:p-8 lg:col-span-8">
          <template v-if="useCal">
            <div v-show="state !== 'idle'" ref="container" class="min-h-[640px] w-full" />
            <div v-if="state === 'idle'" class="flex min-h-[320px] flex-col items-center justify-center gap-4 text-center">
              <Icon name="material-symbols:calendar-month-outline" class="h-12 w-12 text-primary-container" aria-hidden="true" />
              <button type="button" class="btn-primary" @click="loadCal">{{ t('booking.show') }}</button>
              <p class="max-w-md text-label-sm text-on-surface-variant">{{ t('booking.notice') }}</p>
            </div>
            <p v-if="state === 'loading'" class="p-4 text-center text-on-surface-variant" role="status">{{ t('booking.loading') }}</p>
            <details class="mt-6 border-t border-surface-container-highest pt-4">
              <summary class="cursor-pointer text-label-lg text-primary-container">{{ t('booking.fallbackTitle') }}</summary>
              <LeadForm form-name="lead" source="trial" class="mt-4" plain />
            </details>
          </template>
          <LeadForm v-else form-name="lead" source="trial" plain />
        </div>
      </div>
    </div>
  </section>
</template>
