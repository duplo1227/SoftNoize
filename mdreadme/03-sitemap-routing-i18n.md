# 03 — Sitemap, routing and i18n

## Principles

Polish lives at the root with no prefix, Russian under `/ru`, Ukrainian under `/ua` (locale code `ua`; the hreflang/HTML language tag stays the ISO code `uk`/`uk-UA`). PL slugs are Polish words without diacritics. RU and UK slugs are Latin transliterations, because Cyrillic URLs turn into `%D0%B2...` when copied. Every page exists in all three languages. In code, each page has an internal ID (the "page id" column), and per-language slugs are mapped to it through `customRoutes: 'config'`.

## Pages

| page id | Page | PL | RU | UK |
|---|---|---|---|---|
| home | Home | `/` | `/ru` | `/ua` |
| vocal | Vocal lessons | `/wokal` | `/ru/vokal` | `/ua/vokal` |
| mix | Mix voice | `/spiew-mikstem` | `/ru/vokal-mikst` | `/ua/vokal-mikst` |
| voice | Voice placement / tension | `/emisja-glosu` | `/ru/postanovka-golosa` | `/ua/postanovka-golosu` |
| solfege | Solfège and theory | `/solfez` | `/ru/solfedzhio` | `/ua/solfedzhio` |
| prices | Prices | `/cennik` | `/ru/ceny` | `/ua/tsiny` |
| trial | Free trial lesson | `/lekcja-probna` | `/ru/probnyy-urok` | `/ua/probnyi-urok` |
| stage | First performance | `/pierwszy-wystep` | `/ru/pervoe-vystuplenie` | `/ua/pershyi-vystup` |
| voucher | Gift voucher | `/voucher` | `/ru/sertifikat` | `/ua/sertyfikat` |
| about | About the teacher | `/o-mnie` | `/ru/o-pedagoge` | `/ua/pro-pedahoha` |
| reviews | Reviews | `/opinie` | `/ru/otzyvy` | `/ua/vidhuky` |
| contact | Contact | `/kontakt` | `/ru/kontakty` | `/ua/kontakty` |
| blog | Blog hub | `/blog` | `/ru/blog` | `/ua/blog` |
| terms | Terms (Regulamin) | `/regulamin` | `/ru/pravila` | `/ua/pravyla` |
| privacy | Privacy policy | `/polityka-prywatnosci` | `/ru/konfidencialnost` | `/ua/konfidentsiinist` |

## Blog articles

The blog uses a dynamic route `blog/[slug]`. Slugs differ per language, and translations are linked via a `translationKey` frontmatter field so hreflang and the language switcher work.

| translationKey | PL | RU | UK |
|---|---|---|---|
| throat-tension | `/blog/spiecie-w-gardle-przy-spiewaniu` | `/ru/blog/zazhim-v-gorle-pri-penii` | `/ua/blog/zatysk-u-horli-pid-chas-spivu` |
| what-is-mix | `/blog/co-to-jest-mikst` | `/ru/blog/chto-takoe-mikst` | `/ua/blog/shcho-take-mikst` |
| karaoke-songs | `/blog/co-zaspiewac-w-karaoke` | `/ru/blog/chto-spet-v-karaoke` | `/ua/blog/shcho-zaspivaty-v-karaoke` |
| stage-fright | `/blog/jak-pokonac-treme` | `/ru/blog/kak-poborot-strakh-sceny` | `/ua/blog/yak-podolaty-strakh-stseny` |
| can-anyone-sing | `/blog/czy-kazdy-moze-spiewac` | `/ru/blog/mozhno-li-nauchitsya-pet` | `/ua/blog/chy-mozhna-navchytysia-spivaty` |
| voice-warmup | `/blog/rozgrzewka-glosu` | `/ru/blog/raspevka-pered-peniem` | `/ua/blog/rozspivka-pered-spivom` |

Article texts are not written yet. Build the article template and the blog hub:

- the template has a title, date, reading time, table of contents, optional video, a trial-lesson CTA block, a link to the related service page, and Article plus FAQPage schema;
- do not publish articles until their texts exist;
- while the blog has zero articles, hide it from the menu and serve `/blog` with `noindex`.

The related service page for each article is listed in `04`.

## Possible later page

If it is confirmed that the teacher teaches children, add a `kids` page at `/lekcje-spiewu-dla-dzieci`, `/ru/uroki-vokala-dlya-detey` and `/ua/uroky-vokalu-dlya-ditey`. The "dzieci" keywords currently sit on the home page and would move there. Do not create this page now.

## Navigation

**Header (PL):**

- Strona główna;
- Zajęcia ▾ (Wokal, Śpiew mikstem, Emisja głosu, Solfeż);
- Cennik;
- Pierwszy występ;
- Voucher;
- O mnie;
- Blog (only once articles exist);
- PL / RU / UK switcher;
- a highlighted "Lekcja próbna" button.

On mobile, the menu opens from a burger icon, and the "Lekcja próbna" button stays visible in the header. Follow the header and footer layout from the project design.

**RU labels:**

- Главная;
- Занятия (Вокал, Пение микстом, Постановка голоса, Сольфеджио);
- Цены;
- Первое выступление;
- Сертификат;
- О педагоге;
- Блог;
- button «Пробный урок».

**UK labels:**

- Головна;
- Заняття (Вокал, Спів мікстом, Постановка голосу, Сольфеджіо);
- Ціни;
- Перший виступ;
- Сертифікат;
- Про педагога;
- Блог;
- button «Пробний урок».

**Footer:**

- studio name and OD NOWA address;
- phone, e-mail and messengers (WhatsApp and Telegram everywhere, Viber on UK pages);
- opening hours, written exactly as in the Google Business Profile;
- links to Contact, Terms and Privacy policy, plus Reviews once that page is launched (see `04`);
- a "Cookie settings" link;
- social links (Instagram, TikTok, YouTube, Telegram, Facebook), taken from config, with empty ones hidden.

**Trial lesson page in landing mode:** no main menu and no distracting links. It shows only the logo, the language switcher, the content, the booking calendar and a minimal footer with legal links. Paid ads land here.

## hreflang and canonical

Every page outputs `<link rel="alternate">` to all three versions (`hreflang="pl"`, `"ru"`, `"uk"`) plus `x-default` pointing to the Polish version. Canonical points to the page itself in its own language, never to the PL version. Use absolute URLs on the primary domain without a trailing slash. In `sitemap.xml`, every URL lists its `xhtml:link` alternates.

## Language behaviour

There is no automatic redirect by browser language, because it breaks indexing and ad landing pages. If the browser language is `ru` or `uk` and the visitor is on a PL page, show a small banner once per session offering the same page in their language, and remember a dismissal. The header switcher goes to the equivalent of the current page and keeps query parameters (UTM).

## Redirects (301)

- A URL with a trailing slash redirects to the same URL without it.
- `/pl` and `/pl/*` redirect to the root without a prefix.
- `/uk` and `/uk/*` redirect to `/ua` and `/ua/*`, for people who type the ISO language code.
- `www` redirects to the bare domain (or the other way round, but consistently).
