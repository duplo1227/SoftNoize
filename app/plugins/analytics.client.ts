// Consent Mode v2 + lazy loading of GA4/GTM and Meta Pixel.
// Nothing third-party loads before the visitor consents (see mdreadme/08).

function injectScript(src: string, id: string) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.id = id
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  const { state, load } = useConsent()
  const route = useRoute()

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500,
  })

  captureUtm(route.query)
  load()

  let gaLoaded = false
  let pixelLoaded = false

  function apply() {
    const { analytics, marketing } = state.value
    window.gtag!('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: marketing ? 'granted' : 'denied',
      ad_user_data: marketing ? 'granted' : 'denied',
      ad_personalization: marketing ? 'granted' : 'denied',
    })

    if ((analytics || marketing) && !gaLoaded) {
      if (config.gtmId) {
        window.dataLayer!.push({ 'gtm.start': Date.now(), 'event': 'gtm.js' })
        injectScript(`https://www.googletagmanager.com/gtm.js?id=${config.gtmId}`, 'gtm')
        gaLoaded = true
      }
      else if (config.ga4Id) {
        injectScript(`https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`, 'gtag')
        window.gtag!('js', new Date())
        window.gtag!('config', config.ga4Id)
        gaLoaded = true
      }
    }

    if (marketing && config.metaPixelId && !pixelLoaded) {
      /* Meta Pixel base code, loaded only after marketing consent */
      const n = function (...args: unknown[]) {
        const self = n as unknown as { callMethod?: (...a: unknown[]) => void, queue: unknown[] }
        if (self.callMethod) self.callMethod(...args)
        else self.queue.push(args)
      } as unknown as Window['fbq'] & { queue: unknown[], loaded: boolean, version: string, push: unknown }
      // Same shape as Meta's official snippet: fbq.push = fbq and window._fbq
      Object.assign(n!, { queue: [], loaded: true, version: '2.0', push: n })
      window.fbq = n;
      (window as unknown as { _fbq: unknown })._fbq = n
      injectScript('https://connect.facebook.net/en_US/fbevents.js', 'fbq')
      window.fbq!('init', config.metaPixelId)
      window.fbq!('track', 'PageView')
      pixelLoaded = true
    }
  }

  watch(() => [state.value.analytics, state.value.marketing, state.value.decidedAt], apply, { immediate: true })

  useRouter().afterEach((to) => {
    captureUtm(to.query)
    if (pixelLoaded) window.fbq?.('track', 'PageView')
  })
})
