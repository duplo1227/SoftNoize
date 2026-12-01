# 08 — Legal pages, structured data, launch checklist

## Legal pages

Two legal pages exist in all three languages:

- `/regulamin` (terms of lessons);
- `/polityka-prywatnosci` (privacy policy).

Both are indexed, carry no keyword targeting, and are linked from the footer and from every form. Their final texts will be provided by Max after a check with a lawyer or accountant, so do not write legal text yourself. Build the pages with the section structure below and a visible placeholder in each section.

**Regulamin — sections:**

- who provides the service (business details);
- booking;
- payment methods;
- trial lesson (free, once per person, cancel 24 h ahead);
- rescheduling and cancellation (notice period in hours);
- validity of packages and vouchers;
- refunds;
- the consumer's 14-day right of withdrawal for online purchases;
- contact for complaints.

**Polityka prywatności (GDPR/RODO) — sections:**

- data controller;
- what data the forms and booking collect;
- purpose and legal basis;
- processors (Netlify, Cal.com, Google Analytics, Meta, Stripe, the e-mail sending service);
- cookies and how to change consent;
- retention;
- the user's rights;
- contact.

**Image consent.** Before any student photo, video or audio appears on the site, written consent (zgoda na wizerunek) is required. The reviews and before/after components must support an "anonymous" mode: initials only, no photo.

## Cookie consent

Use a custom banner with three categories (necessary, analytics, marketing), equal-weight accept and reject buttons, and a settings view. It integrates Google Consent Mode v2. Meta Pixel, GA4, the Google Maps embed and the YouTube player load only after the relevant consent or an explicit click. Banner copy exists in PL, RU and UK.

## Structured data (schema.org)

Use `nuxt-schema-org`. All values come from the data file.

- **Site-wide:** `MusicSchool` (a LocalBusiness subtype) with name "Soft Noize", address (OD NOWA, [street], [postcode] Wrocław), geo, telephone, URL, opening hours, price range, `areaServed: Wrocław`, `knowsLanguage: pl, uk, ru`, and `sameAs` links to the social profiles.
- **About page:** `Person` for the teacher, linked to the school with `worksFor`.
- **Prices, trial, stage and voucher pages:** `Offer` (or `Service` with offers) for each product, with price and `PLN`. The trial lesson is an offer with price 0.
- **Pages with an FAQ block:** `FAQPage`, generated from the FAQ component so the markup and the visible text never drift apart.
- **Blog articles:** `Article` plus `FAQPage` where relevant.
- **Every page:** `BreadcrumbList`.
- **Never:** `AggregateRating` or `Review` markup, unless it is generated from real reviews displayed on the site.

## Analytics events

The events are listed in `02`. Make sure every event carries `language` and `page_type`, and that the lead form and booking pass the stored UTM source.

## Local SEO (outside the codebase, for Max)

- Set up the Google Business Profile, with the NAP identical to the site footer.
- Connect Google Search Console for the domain property and submit the sitemap.
- Ask for Google reviews after the third lesson.

## Launch checklist for the agent

1. All 15 pages exist in PL, RU and UK, with the slugs from `03`.
2. Title, description and H1 on every page match `04`; there is exactly one H1 per page.
3. hreflang (pl, ru, uk, x-default → pl) and a self-referencing canonical are on every page; verify them in the built HTML.
4. `sitemap.xml` contains all three languages with alternates; `/blog` and `/opinie` are excluded while they are `noindex`.
5. `robots.txt` allows search engines and AI crawlers and links to the sitemap.
6. Trailing-slash, `/pl`, `/ua` and www redirects work (see `03`).
7. The language switcher keeps the current page and the UTM parameters.
8. Prices render from the data file everywhere, and changing one value updates every page and language.
9. Every placeholder in brackets is visible and listed in a `TODO.md` report you generate at the end.
10. Booking works on the trial page in all three languages, and the fallback form delivers e-mail with language and UTM.
11. Voucher checkout works end to end in Stripe test mode (BLIK, P24, card): payment → webhook → PDF e-mailed to buyer and studio, in the buyer's page language.
12. The cookie banner blocks GA4, Pixel, Maps and YouTube until consent; Consent Mode v2 signals are correct.
13. Schema validates in the Rich Results Test (MusicSchool, FAQPage, Offer, BreadcrumbList).
14. Lighthouse mobile scores 95+, LCP is under 2.5 s, and nothing auto-plays.
15. The site matches the project design on mobile, tablet and desktop; deviations are listed in the summary.
16. 404 pages exist in each language, and the OG image and favicon are in place.
