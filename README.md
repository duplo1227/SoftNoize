# Soft Noize — website

Vocal and solfège studio in Wrocław. Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS 4 · Nuxt Content · Netlify (static).
Specs live in [mdreadme/](mdreadme/), the design in [stitch_soft_noize_vocal_studio_website/](stitch_soft_noize_vocal_studio_website/).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build -> .output/public
npm run typecheck
```

Node 22 or 24 LTS recommended (Netlify uses 22).

## Where things are

| What | Where |
|---|---|
| Prices, terms, contact, messengers, teacher, Stripe Price IDs | `app/config/studio.ts` (single source; `null` = not confirmed → visible placeholder) |
| Page ids ↔ URLs per language | `app/config/routes.ts` |
| Page copy + SEO (title, description, H1, FAQ) | `content/{pl,ru,ua}/<pageId>.md` |
| UI microcopy (nav, forms, cookie banner, 404…) | `i18n/locales/{pl,ru,ua}.json` |
| Design tokens | `app/assets/css/main.css` (`@theme`) |
| Blog articles | `content/blog/{pl,ru,ua}/*.md` (`draft: false` to publish) |
| Voucher checkout (Stripe) | `netlify/functions/voucher-checkout.mts` |
| Redirects / headers | `public/_redirects` / `netlify.toml` |

Content is read only through `usePage()` / `useStudio()` so the source can move to Storyblok (phase 2) without touching components.

### Copy files

Markdown with a few components:

- `:cta-button{label="…" action="trial|scroll|voucher"}` — CTA button
- `:messenger-link{kind="whatsapp|telegram|viber"}` — opens the chat link from `studio.ts`
- `:price{id="lesson2h"}` — price from `studio.ts`
- `:todo[…]` — visible placeholder for a missing fact
- `::page-section`, `:::card-grid`, `:::steps`, `::faq-block` (FAQ comes from frontmatter `faq`)

`npm run import-copy` re-imports `mdreadme/05–07` + `04` and **overwrites** `content/{pl,ru,ua}`. Use it only before manual edits begin.

## Go-live switches

- Reviews page: set `reviewsLive` in `app/components/site/Footer.vue` and remove `reviews` from `NOINDEX_PAGES` / sitemap exclude.
- Blog in menu: `showBlog` in `app/components/site/Header.vue` once articles exist.
- Voucher online payment turns on automatically when `stripePriceId` is set in `studio.ts` (otherwise the page shows an order form).

Open items: [TODO.md](TODO.md).
