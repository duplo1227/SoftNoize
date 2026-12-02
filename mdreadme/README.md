# Soft Noize — website build documentation

This folder contains everything an AI coding agent (or a developer) needs to build the Soft Noize website: business context, tech stack, sitemap and routing, SEO metadata per page, and final page copy in three languages. Read the whole folder before writing any code.

## Reading order

1. `01-project-brief.md` — the business, audience, products and prices, tone of voice, and how to treat the design.
2. `02-tech-stack.md` — stack (EvolaTec standard: Nuxt, Vue 3, TypeScript, Tailwind CSS, Netlify), modules, integrations, phases.
3. `03-sitemap-routing-i18n.md` — every URL in all three languages, navigation, hreflang, canonical, language switching.
4. `04-seo-per-page.md` — Title, meta description, H1 and target keywords for every page and language.
5. `05-content-pl.md`, `06-content-ru.md`, `07-content-uk.md` — page copy.
6. `08-legal-schema-launch.md` — legal pages, schema.org, analytics events, launch checklist.
7. `09-open-questions.md` — facts that are still unknown and where placeholders appear on the site.

## Rules for the agent

**Design.** The visual design already exists in this project (design files, mockups or screens provided alongside these docs). It is the single source of truth for layout, colours, typography, spacing and components. Do not invent a new visual style and do not override the design with your own taste. If a page or state has no design yet, build it from the existing design system and components so it looks like part of the same site, and list it in your summary as "built without a dedicated design".

**Sources of truth.** Meta tags (Title, description, H1) come from `04-seo-per-page.md`. Page body copy comes from files `05`–`07`. If an H1 in the copy differs from `04`, `04` wins. Prices, durations and terms live in one data source (see `02`) and are rendered on every page and in every language from there — never hard-coded into copy.

**Do not invent facts.** Everything in square brackets is a placeholder: teacher's name, address, phone, package validity, rescheduling rules. Render placeholders visibly (or flag them as `TODO` in content) so they are caught in review. Never invent biography, reviews, ratings, photos, addresses or studio equipment. Fake reviews and fake rating markup are forbidden.

**Notes inside the copy.** The copy files are written in the site's languages. Lines starting with "> Developer note:" (in English), and bracketed phrases describing media such as "[Tu krótkie nagranie audio...]", are instructions for you, not visitor-facing text. Turn them into the matching component placeholder (audio player, gallery, reviews widget) or a code comment.

**Buttons.** Bold bracketed text such as **[Zapisz się na darmową lekcję próbną]** is a CTA button. All "trial lesson" CTAs link to the trial lesson page in the current language; on the trial lesson page itself they scroll to the booking calendar. "Buy voucher" buttons start the voucher checkout (see `02`, payments). Plain bracketed messenger links (WhatsApp, Telegram, Viber) open the chat links from the data file.

**Languages.** Polish is the default language (site root); Russian and Ukrainian are full versions of every page. There is no English version. The Ukrainian locale code is `ua` (URLs `/ua/...`, switcher label "UA"), decided by Max on 2 December 2026 because that is what people use. The hreflang and `<html lang>` tag stays the ISO language code `uk-UA`, because search engines only understand that one.

**Code style.** Strict TypeScript, Composition API with `<script setup lang="ts">`, Tailwind utilities instead of custom CSS wherever possible. Code comments in English. Keep the project README short and practical.

## Related sources

The original working documents are a Claude Doc ("Вокальная студия Wrocław — план, сайт, соцсети") and the Google Sheet "Soft Noize keywords". These files are a snapshot as of 1 December 2026. If the keyword sheet changes, update `04-seo-per-page.md`.
