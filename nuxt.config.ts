import tailwindcss from '@tailwindcss/vite'
import { LOCALES, PAGES, pagePath } from './app/config/routes'
import { studio } from './app/config/studio'

// i18n custom routes: route name -> per-locale path
const i18nPages = Object.fromEntries(
  Object.values(PAGES).map(p => [p.route, { ...p.paths }]),
)
// Localized 404 pages: /404, /ru/404, /uk/404 (served with status 404 by netlify.toml)
i18nPages['not-found'] = { pl: '/404', ru: '/404', uk: '/404' }

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: true },

  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/seo',
  ],

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  typescript: { strict: true },

  site: {
    url: studio.url,
    name: studio.name,
    trailingSlash: false,
    defaultLocale: 'pl',
  },

  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [{ name: 'theme-color', content: '#7d3c53' }],
    },
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'pl',
    baseUrl: studio.url,
    locales: [
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json' },
      { code: 'ru', language: 'ru', name: 'Русский', file: 'ru.json' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json' },
    ],
    detectBrowserLanguage: false,
    customRoutes: 'config',
    // route names are generated from app/config/routes.ts, so the typed route map can't check them
    pages: i18nPages as never,
  },

  fonts: {
    defaults: {
      subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext'],
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
    },
    families: [
      { name: 'Playfair Display', provider: 'google' },
      { name: 'Source Sans 3', provider: 'google' },
    ],
  },

  icon: {
    mode: 'svg',
    serverBundle: { collections: ['material-symbols'] },
    clientBundle: { scan: true },
  },

  image: { format: ['avif', 'webp'] },

  content: {
    experimental: { sqliteConnector: 'native' },
  },

  sitemap: {
    // reviews and blog stay out of the sitemap while noindex (see 08)
    exclude: [
      ...LOCALES.map(l => pagePath('reviews', l)),
      ...LOCALES.map(l => pagePath('blog', l)),
      ...LOCALES.map(l => `${pagePath('blog', l)}/**`),
      '/404', '/ru/404', '/uk/404',
    ],
  },

  robots: {
    groups: [
      { userAgent: ['*'], allow: ['/'] },
      { userAgent: ['GPTBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'PerplexityBot', 'Google-Extended', 'CCBot', 'Applebot-Extended'], allow: ['/'] },
    ],
  },

  schemaOrg: {
    identity: 'Organization',
  },

  ogImage: { enabled: false },

  runtimeConfig: {
    public: {
      calLink: '', // NUXT_PUBLIC_CAL_LINK, e.g. "softnoize/lekcja-probna"
      gtmId: '', // NUXT_PUBLIC_GTM_ID
      ga4Id: '', // NUXT_PUBLIC_GA4_ID (used if no GTM)
      metaPixelId: '', // NUXT_PUBLIC_META_PIXEL_ID
      turnstileSiteKey: '', // NUXT_PUBLIC_TURNSTILE_SITE_KEY
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/ru', '/uk', '/404', '/ru/404', '/uk/404'],
      failOnError: true,
    },
  },

  routeRules: {
    '/**': { prerender: true },
  },
})
