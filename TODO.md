# TODO — open items before launch

Generated on 2026-12-01. Every item here is visible on the site as a dashed placeholder (`[…]`) or an empty media tile.
Answers go into `app/config/studio.ts` (data) or `content/…` (copy). See `mdreadme/09-open-questions.md`.

## Data file (`app/config/studio.ts`)

- [ ] Teacher: full name, first name, gender (RU/UK About copy uses masculine forms), photo, confirmed teaching languages
- [ ] OD NOWA street + postcode, geo coordinates
- [ ] Phone, e-mail, opening hours (exactly as in Google Business Profile), usual reply time
- [ ] WhatsApp, Telegram, Viber links; social profile URLs (empty ones stay hidden)
- [ ] Google Maps embed URL, Google review link
- [ ] Confirm: rescheduling notice (24 h), "Start" validity (6 weeks), "Pierwsza scena" validity (not set), voucher validity (6 months), late-cancellation rule
- [ ] Next karaoke evening date and venue
- [ ] Domain `softnoize.pl` (used for canonical, hreflang, sitemap)
- [ ] Stripe Price IDs per voucher product (enables online voucher checkout)

## Integrations / environment (see `.env.example`)

- [ ] Cal.com account + trial lesson event → `NUXT_PUBLIC_CAL_LINK` (until then the trial page shows the lead form)
- [ ] GA4 / GTM ID, Meta Pixel ID
- [ ] Stripe account with BLIK + Przelewy24 enabled → `STRIPE_SECRET_KEY`
- [ ] **Voucher webhook + PDF + e-mail not built yet** (needs: e-mail sending service choice, sender address). Until it exists, keep Stripe Price IDs empty so the voucher page uses the order form — but note its copy ("płacisz online… PDF od razu") then describes a flow that does not exist yet: change the "Jak to działa" steps and the voucher meta descriptions in `content/*/voucher.md` or finish the webhook before launch (see mdreadme/02).
- [ ] Netlify Forms: enable form notifications (e-mail, optionally Telegram) in the Netlify UI; consider Turnstile on top of honeypot + Netlify spam filter
- [ ] OG image: a simple branded placeholder is in `public/og-image.png`; replace with the final brand image
- [ ] Privacy policy must mention Cal.com, Netlify, Google, Meta, Stripe, e-mail provider (legal text by Max)

## Legal

- [ ] Regulamin and Polityka prywatności texts (all three languages) — section skeletons are in place

## Copy placeholders by page

### PL

- `pl/about.md`: Imię Nazwisko · Imię · Jedno zdanie o tym, skąd pochodzi i od kiedy jest we Wrocławiu. · 2–3 zdania: pierwsze zetknięcie ze śpiewem, moment, w którym zrozumiał, że chce się tym zajmować. Konkretna historia, np. chór, szkoła muzyczna, pierwszy koncert. · uczelnia / szkoła muzyczna, kierunek, rok · doświadczenie sceniczne: koncerty, zespoły, opera, musical · od kiedy uczy i ilu uczniów mniej więcej miał · sprawdzić · media (video): 3–4 zdjęcia z lekcji i z występów, krótkie wideo-powitanie 60 s
- `pl/contact.md`: kilku godzin · Najbliższy przystanek tramwajowy/autobusowy i linie. Gdzie zaparkować. Zdjęcie wejścia i opis, jak znaleźć salę. · media (map): Mapa Google
- `pl/home.md`: do 24 godzin przed zajęciami · adres · Najbliższy przystanek: ... · sprawdzić języki
- `pl/mix.md`: Tu nagranie: ta sama fraza falsetem i mikstem.
- `pl/prices.md`: sprawdzić z nauczycielem, co faktycznie jest w sali · do 24 godzin
- `pl/reviews.md`: Link do wystawienia opinii · media (reviews): Widżet z opiniami Google · media (audio): 2–3 nagrania audio: ten sam fragment piosenki na pierwszej lekcji i po kilku tygodniach. Podpis: imię, ile lekcji, nad czym pracowaliśmy. · media (video): Krótkie filmy z uczniami, kiedy się pojawią
- `pl/stage.md`: Termin najbliższego wieczoru: ... · media (gallery): Galeria zdjęć i filmów z poprzednich wieczorów, kiedy się pojawią
- `pl/trial.md`: co najmniej 24 godziny wcześniej · media (reviews): 2–3 prawdziwe opinie uczniów, kiedy się pojawią
- `pl/vocal.md`: media (audio): Tu krótkie nagranie audio: ta sama fraza zaśpiewana popowo i operowo.
- `pl/voice.md`: Jeśli nauczyciel pracuje też z głosem mówionym: dodać blok „Emisja głosu do mówienia” dla nauczycieli, prezenterów i osób, które dużo mówią w pracy.
- `pl/voucher.md`: 6 miesięcy · media (voucher-preview): Podgląd vouchera

### RU

- `ru/about.md`: Имя Фамилия · Имя · Одно предложение: откуда родом и с какого года во Вроцлаве. · 2–3 предложения: первое знакомство с пением и момент, когда понял, что хочет этим заниматься. Конкретная история: хор, музыкальная школа, первый концерт. · вуз или училище, специальность, год · сценический опыт: концерты, группы, опера, мюзикл · сколько лет преподаёт и примерно сколько было учеников · уточнить · media (video): 3–4 фото с уроков и выступлений, видеоприветствие на 60 секунд
- `ru/contact.md`: нескольких часов · Ближайшая остановка трамвая или автобуса и номера маршрутов. Где припарковаться. Фото входа и как найти класс. · media (map): Карта Google
- `ru/home.md`: не позднее чем за 24 часа · адрес · Ближайшая остановка: ...
- `ru/mix.md`: Здесь запись: одна фраза фальцетом и микстом.
- `ru/prices.md`: с инструментом и звуком — уточнить · уточнить у педагога · не позднее чем за 24 часа
- `ru/reviews.md`: Ссылка на отзыв · media (reviews): Виджет с отзывами Google · media (audio): 2–3 аудиозаписи: один и тот же фрагмент песни на первом уроке и через несколько недель. Подпись: имя, сколько уроков, над чем работали. · media (video): Короткие видео с учениками, когда появятся
- `ru/stage.md`: Дата ближайшего вечера: ... · media (video): Фото и видео с прошлых вечеров, когда появятся
- `ru/trial.md`: минимум за 24 часа · media (reviews): 2–3 настоящих отзыва, когда появятся
- `ru/vocal.md`: media (audio): Здесь короткая аудиозапись: одна и та же фраза в эстрадной и оперной манере.
- `ru/voice.md`: Если педагог работает и с разговорным голосом: добавить блок «Постановка голоса для речи» для преподавателей, ведущих и тех, кто много говорит на работе.
- `ru/voucher.md`: 6 месяцев · media (voucher-preview): Превью сертификата

### UA

- `ua/about.md`: Ім'я Прізвище · Ім'я · Одне речення: звідки родом і від якого року у Вроцлаві. · 2–3 речення: перше знайомство зі співом і момент, коли зрозумів, що хоче цим займатися. Конкретна історія: хор, музична школа, перший концерт. · заклад освіти, спеціальність, рік · сценічний досвід: концерти, гурти, опера, мюзикл · скільки років викладає і приблизно скільки було учнів · уточнити · media (video): 3–4 фото з уроків і виступів, відеопривітання на 60 секунд
- `ua/contact.md`: кількох годин · Найближча зупинка трамвая чи автобуса та номери маршрутів. Де припаркуватися. Фото входу й як знайти клас. · media (map): Карта Google
- `ua/home.md`: не пізніше ніж за 24 години · адреса · Найближча зупинка: ...
- `ua/mix.md`: Тут запис: одна фраза фальцетом і мікстом.
- `ua/prices.md`: з інструментом і звуком — уточнити · уточнити в педагога · не пізніше ніж за 24 години
- `ua/reviews.md`: Посилання на відгук · media (reviews): Віджет із відгуками Google · media (audio): 2–3 аудіозаписи: той самий фрагмент пісні на першому уроці та через кілька тижнів. Підпис: ім'я, скільки уроків, над чим працювали. · media (video): Короткі відео з учнями, коли з'являться
- `ua/stage.md`: Дата найближчого вечора: ... · media (video): Фото й відео з минулих вечорів, коли з'являться
- `ua/trial.md`: щонайменше за 24 години · media (reviews): 2–3 справжні відгуки, коли з'являться
- `ua/vocal.md`: media (audio): Тут коротке аудіо: та сама фраза в естрадній і оперній манері.
- `ua/voice.md`: Якщо педагог працює й з розмовним голосом: додати блок «Постановка голосу для мовлення» для викладачів, ведучих і тих, хто багато говорить на роботі.
- `ua/voucher.md`: 6 місяців · media (voucher-preview): Попередній перегляд сертифіката
