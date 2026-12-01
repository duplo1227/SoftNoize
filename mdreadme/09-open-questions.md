# 09 — Open questions and placeholders

These facts are not confirmed yet. On the site they appear as bracketed placeholders. The agent must not fill them in with guesses. When Max provides an answer, it goes into the data file (or the copy), and the placeholder disappears.

## About the teacher

| Question | Where it appears |
|---|---|
| Full name | About page (all languages), titles in `04`, Person schema |
| Gender | RU/UK About copy uses masculine past-tense forms ("Как я начал петь", "Як я почав співати"); adjust if the teacher is a woman |
| Short bio: where they're from, how they started singing | About page |
| Education (school or academy, field, year) | About page |
| Stage experience (concerts, ensembles, opera, musicals) | About page |
| Since when they teach, and roughly how many students | About page |
| Teaching languages: confirm PL, UK and RU | Home, About, Contact, schema `knowsLanguage` |
| Do they teach children? | Decides whether the `kids` page is created (see `03`) |
| Do they teach speaking voice (presenters, teachers)? | Possible extra block on the voice placement page |
| Photos and a 60-second video greeting | Hero, About page |

## Terms

| Question | Current assumption |
|---|---|
| Rescheduling notice | 24 hours |
| Package "Start" validity | 6 weeks |
| Package "Pierwsza scena" validity | not set |
| Voucher validity | 6 months |
| What happens with a late cancellation (lesson counted or not) | not set |
| What is actually in the room (piano, microphone, speakers) | the prices page currently has a note asking to verify; do not promise equipment |

## Location and contact

| Question | Where it appears |
|---|---|
| Exact address of OD NOWA, postcode | Footer, Contact page, schema, map |
| Nearest tram or bus stop and lines; parking; entrance description and photo | Home ("where we are"), Contact page |
| Phone number | Footer, Contact page, schema |
| WhatsApp, Telegram and Viber links | CTAs, footer |
| E-mail | Footer, Contact page, form notifications |
| Opening hours | Footer, Contact page, schema |
| Usual reply time to messages | Contact page ("we reply within [X hours]") |

## Performance evenings

| Question | Where it appears |
|---|---|
| Where the karaoke evenings take place and how often | First performance page |
| Date of the next evening | First performance page |

## Brand and technical

| Question | Notes |
|---|---|
| Domain | softnoize.pl planned; confirm it is registered |
| Social handles | @softnoize planned on Instagram, TikTok and YouTube |
| Logo and favicon | should come with the project design |
| Cal.com account and event type for the trial lesson | needed for the embed |
| GA4, GTM and Meta Pixel IDs | environment variables |
| Stripe account (business details, BLIK and P24 enabled) | needed for voucher checkout at launch; if not ready, the voucher page falls back to order-by-form (see `02`) |
| Sender e-mail address for vouchers and form notifications | e.g. kontakt@softnoize.pl |

## Keyword decisions still open

These keywords are still under discussion:

- "tanie lekcje śpiewu wrocław" (cheap): keep or drop, depending on how the brand wants to be positioned;
- "wokal studio wrocław": the searcher may be looking for a recording studio;
- "emisja głosu szkolenie / kurs": partly speaking-voice intent;
- the "dzieci" (children) keywords: depend on the kids question above.
