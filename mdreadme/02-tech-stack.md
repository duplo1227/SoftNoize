# 02 — Tech stack and architecture

The stack matches the EvolaTec standard (evolatec.de) so the project can be maintained alongside other EvolaTec sites: Nuxt, Vue 3, TypeScript, Tailwind CSS, hosted on Netlify.

## Foundation

- **Framework:** Nuxt (latest stable) on Vue 3, Composition API with `<script setup lang="ts">`, TypeScript in strict mode.
- **Styling:** Tailwind CSS. Design tokens (colours, fonts, radii, spacing) are taken from the existing project design and defined once in the Tailwind config, not scattered across components.
- **Hosting:** Netlify, static generation (`nuxt generate`) with every page prerendered in every language. Netlify Functions are used only where unavoidable: form handling now, a Stripe webhook later.
- **Fonts:** self-hosted via `@nuxt/fonts`, with no request to Google Fonts at runtime.

Recommended modules:

- `@nuxtjs/i18n`;
- `@nuxtjs/tailwindcss`, or Tailwind via its Vite plugin, whichever current EvolaTec projects use;
- `@nuxt/image`;
- `@nuxt/fonts`;
- `@nuxtjs/sitemap`, `nuxt-schema-org` and `@nuxtjs/robots`, convenient to install together via `@nuxtjs/seo`;
- `@nuxt/content` for copy in phase 1.

## Content and data

**Phase 1 (launch).** Copy lives in the repository via Nuxt Content, with one file per page per language, for example `content/pl/wokal.md` and `content/ru/vokal.md`. Meta fields (title, description, h1) go in each file's frontmatter, with values from `04-seo-per-page.md`.

The following live in one typed data file, for example `app/config/studio.ts` or `content/data/studio.json`:

- prices, durations and validity periods;
- contact details and address;
- messenger links;
- the teacher's name.

Every page and every schema block reads from it. Copy and prices do not depend on any CMS account.

**Phase 2.** Connect Storyblok (as in other EvolaTec projects) so the teacher or Max can edit copy and prices without a deploy. For that reason, content is accessed through a thin layer of composables (`usePage(slug)`, `useStudio()`), never by calling Nuxt Content directly inside components. Switching the source to Storyblok must only touch that layer.

## i18n

Configure `@nuxtjs/i18n` as follows:

- strategy `prefix_except_default`, `defaultLocale: 'pl'`;
- locales `pl`, `ru`, `ua`, with `language` set to `pl-PL`, `ru` and `uk-UA` (the `ua` locale code is what visitors see in URLs and the switcher; `language` keeps the ISO tag for hreflang);
- different slugs per language via `customRoutes: 'config'`, following the map in `03-sitemap-routing-i18n.md`.

Browser-language redirect is disabled (`detectBrowserLanguage: false`). Instead, a subtle once-per-session banner offers the same page in the visitor's language. The language switcher links to the equivalent page, not the home page. hreflang and canonical come from `useLocaleHead`; make sure `x-default` points to Polish. Details are in `03`.

## Trial lesson booking

At launch, booking uses an inline Cal.com embed on the trial lesson page, not a popup. It collects name, phone or e-mail, lesson language and a comment, and its UI language matches the page. The embed is click-to-load: a static placeholder with a "show available times" button loads Cal.com only after the click. This keeps Core Web Vitals clean and needs no extra cookie category, since loading happens at the visitor's explicit request (mention Cal.com in the privacy policy).

Later, booking will move to Max's own booking system (currently being built for beauty salons). Wrap booking in a `BookingWidget` component with a provider prop, so that swapping providers never touches page code.

The fallback is a simple lead form: name, phone or e-mail, language, message and a GDPR (RODO) consent checkbox.

- It is submitted via Netlify Forms or a Netlify Function to e-mail, and optionally to a Telegram bot.
- Spam protection is mandatory: a honeypot field plus Cloudflare Turnstile or Netlify's reCAPTCHA, preferably invisible.

## Payments

**Vouchers: online at launch.** The voucher page copy promises online payment and an instant PDF, and vouchers are the main December/February product, so voucher checkout is part of the launch scope:

- Stripe Checkout with BLIK, Przelewy24 and card, currency PLN;
- custom fields in checkout: recipient's name and a short personal message (or a small form on the voucher page that passes them as metadata);
- a Stripe webhook handled by a Netlify Function generates a PDF voucher (studio branding from the design, recipient name, message, product, unique code, validity date) and e-mails it to the buyer, with a copy to the studio;
- voucher codes are stored (Stripe metadata is enough at this scale) so the studio can check them.

If voucher checkout cannot be finished before launch, the voucher page must not promise instant PDF: switch the "how it works" steps to "order via form → we send payment details and the PDF by e-mail", and change the descriptions in `04` accordingly. Do not ship a page whose steps describe a flow that doesn't exist.

**Lessons and packages: offline at launch.** The prices page lists the payment methods (BLIK, bank transfer, cash); packages are arranged after the trial lesson. Online payment for packages is phase 2, using the same Stripe setup.

Stripe Price IDs are stored next to the prices in the data file so the two stay in sync.

## Analytics and cookies

GA4 runs via Google Tag Manager or gtag with Consent Mode v2, which is required for Google Ads. Meta Pixel loads only after consent.

The cookie banner is a custom Vue component, as on evolatec.de:

- three categories: necessary, analytics and marketing;
- "accept all", "reject" and "settings" buttons of equal visual weight;
- the choice is stored and can be changed from a footer link;
- banner copy exists in all three languages.

GA4 events, each with `language` and `page_type` parameters:

- `cta_click`, with `cta_location`;
- `booking_start` and `booking_complete`;
- `form_submit`;
- `whatsapp_click`, `telegram_click`, `viber_click` and `phone_click`;
- `voucher_select`, plus GA4 `begin_checkout` and `purchase` (value in PLN) for voucher orders;
- `audio_play`, for the before/after player.

UTM parameters from social links are stored in sessionStorage and sent with every enquiry in a hidden field, so the source is visible.

## Media

- **Teacher video** (YouTube or Vimeo) uses a lite embed: a thumbnail first, and the player loads only on click.
- **Before/after audio** uses a lightweight custom player built on `<audio>`, with no autoplay and a caption describing each recording.
- **Images** go through `@nuxt/image` in AVIF/WebP with correct `sizes`; the hero image gets `fetchpriority="high"`.

## Technical SEO

- Every page is prerendered and has exactly one H1, plus a unique title and description in each language.
- Every page has an OG image; `nuxt-og-image` with a template is fine.
- `sitemap.xml` includes language alternates.
- `robots.txt` allows search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and similar), as on evolatec.de, and links to the sitemap.
- URLs have no trailing slash, and trailing-slash versions 301 to the clean URL.
- There is a 404 page in each language.

Schema.org is described in `08`.

## Performance and accessibility

Targets are LCP under 2.5 s on mobile, CLS under 0.1, and Lighthouse 95+ in every category. Use semantic markup and a visible focus state, and make everything keyboard-accessible. The FAQ accordion needs proper ARIA, and form fields need real labels rather than placeholders only. The `<html lang>` attribute follows the active locale.

## Components

Build components according to the project design. The page copy implies these reusable sections:

- `HeroSection`, `AudienceList`, `SkillsGrid`, `StudentPath` (four steps);
- `PriceCards`, `FaqAccordion` (also emits FAQPage schema);
- `AudioBeforeAfter`, `ReviewsWidget`, `VideoLite`;
- `MapEmbed` (loaded on click or after consent);
- `CtaBand`, `BookingWidget`, `LeadForm`.

There are two layouts:

- **default:** header and footer as described in `03`;
- **landing:** for the trial lesson page, with no main menu, only the logo, the language switcher and booking.

## Deployment

The repository is on GitHub. Netlify deploys automatically from `main` and creates deploy previews for every PR. The domain is [softnoize.pl], with availability still to be confirmed (see `09`).

Environment variables:

- GA4 / GTM ID;
- Meta Pixel ID;
- Cal.com link;
- Stripe secret key, webhook secret and Price IDs;
- e-mail sending service credentials (for voucher PDFs and form notifications).
