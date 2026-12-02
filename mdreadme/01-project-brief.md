# 01 — Project brief

## What this is

Soft Noize is a small vocal and solfège studio in Wrocław, Poland. Today it is one teacher, and lessons take place at the OD NOWA venue. The project manager is Max (website, marketing, enquiries, booking). The long-term goal is a full vocal school with several teachers and small groups, so the website is built as a school website from day one, not as a one-person business card.

## Positioning

The core idea is a path from the first lesson to the first performance. Most competitors sell "singing lessons"; Soft Noize ends the path with a stage — a performance at a karaoke evening held for Soft Noize students. This is not a bar gig or an open mic. It is a friendly, closed evening where the audience is other students, their friends and the teacher.

Polish tagline: "Od pierwszej lekcji do pierwszego występu — śpiewaj swobodnie, bez spięć."

What the teacher offers and the site sells:

- releasing tension and freeing the voice (emisja głosu / voice placement);
- singing in mix voice;
- vocals across styles, from pop and rock to classical and operatic delivery;
- working through any song the student brings;
- solfège, music reading and rhythm, built into the lesson;
- stage presence and preparation for a first performance.

## Audience

The primary audience is adults aged roughly 20–45 who sing "for themselves" and feel shy about it: their voice is tense, it breaks on high notes, or someone once told them they "have no ear". The second group is Russian- and Ukrainian-speaking residents of Wrocław who want lessons in their own language. Further groups:

- beginner musicians and cover-band singers who lack technique and theory;
- people preparing for an audition or music school entrance;
- gift buyers looking for a voucher.

The site must feel approachable for every age, never youth-only in tone.

Whether the teacher teaches children is not yet confirmed (see `09`). There is no kids page at launch.

## Language strategy

The site is fully available in three languages: Polish (default, site root), Russian and Ukrainian. Social media runs in Ukrainian and Russian and links straight to `/ua/...` or `/ru/...`. Paid ads (Google Ads, Meta Ads) run only in Polish and land only on Polish pages. There is no English version.

## Products and prices

Prices are a single data source (see `02`), identical in every language, currency PLN (zł).

| Product | What's included | Price |
|---|---|---|
| Trial lesson (Lekcja próbna) | ~60 min: introduction, warm-up, voice check, the student's song, a plan. Once per person | free |
| 1-hour lesson | exercises and work on one song | 120 zł |
| 2-hour lesson | full lesson: technique, song, solfège | 200 zł |
| Package "Start" | 4 × 2-hour lessons, valid [6 weeks] | 720 zł (180 zł per lesson) |
| Package "Pierwsza scena" | 8 × 2-hour lessons + dress rehearsal + performance at the karaoke evening + video recording | 1490 zł |
| Gift voucher | any lesson or package, valid [6 months] | price of the chosen item |

Lessons and packages are paid by BLIK, bank transfer or cash on site, and packages are paid in advance. Vouchers are bought online (see `02`). Lessons can be rescheduled [up to 24 hours] before the start. Trial lessons should also be cancelled 24 hours ahead. Values in square brackets are not confirmed yet.

Later, at the school stage, small groups (3–6 people) and a second teacher will be added. The data model must allow this: a teacher is its own entity, not a hard-coded name.

## Tone of voice

The page copy is already written (files `05`–`07`), so do not rewrite it. For microcopy that the copy files do not cover, match the same tone: calm, warm, no hype, no "unlock your potential". This covers:

- form errors;
- banners and button labels;
- confirmation e-mails;
- 404 pages.

Polish addresses the reader with a capitalised "Ty" ("Twój głos"). Russian and Ukrainian use the polite "вы / ви". The site speaks as the studio ("we"), except on the About page, where the teacher speaks in the first person. Polish forms addressed to the reader must be gender-neutral (not "byłeś", but "Twój głos był").

## Design

The design for this site already exists in the project and must be followed exactly. Use it for:

- layout and page structure;
- colours, typography and spacing;
- components and their states;
- the responsive behaviour shown in the design files.

Where the copy files contain a section the design does not show, place it using the closest existing component pattern rather than inventing a new one. Flag every such case in your summary.

Functional requirements that apply regardless of the design:

- mobile-first, since most traffic arrives from social media and ads on phones;
- WCAG AA contrast and a visible focus state;
- body text no smaller than the size used in the design;
- fonts must fully support Polish diacritics (ą ę ł ś ź ż) and Cyrillic, including Ukrainian letters (ї є ґ);
- no auto-playing audio or video.

## What the site must achieve

The main goal is to get visitors to book the free trial lesson. Secondary goals are selling vouchers (especially in December and February), explaining the value of the "Pierwsza scena" package, and collecting reviews. Secondary contact channels are WhatsApp and Telegram on all pages, plus Viber on UK pages.

The success metric is trial-lesson bookings, tracked with source and language.
