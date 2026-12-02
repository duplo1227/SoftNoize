// Single source of truth for prices, terms, contact details and people.
// Every page, every language and every schema.org block reads from here.
// `null` means "not confirmed yet" (see mdreadme/09-open-questions.md):
// the UI renders a visible placeholder and the value is listed in TODO.md.
import type { Locale } from './routes'

export type ProductId = 'trial' | 'lesson1h' | 'lesson2h' | 'start' | 'stage'

export interface Product {
  id: ProductId
  /** Price in PLN. 0 = free. */
  price: number
  /** Duration of one lesson in minutes. */
  lessonMinutes: number
  /** Number of lessons included. */
  lessons: number
  /** Validity in weeks for packages; null = not set yet. */
  validityWeeks?: number | null
  /** Whether the value of validityWeeks is confirmed. */
  validityConfirmed?: boolean
  /** Can be bought as a gift voucher. */
  voucher: boolean
  /** Stripe Price ID for voucher checkout (test or live, set per environment). */
  stripePriceId: string | null
  /** Highlighted on price cards. */
  featured?: boolean
}

export interface Teacher {
  id: string
  /** Full name; null until confirmed. */
  name: string | null
  /** First name used in the About H1; null until confirmed. */
  firstName: string | null
  gender: 'female' | 'male' | null
  /** ISO 639-1 teaching languages (schema.org knowsLanguage): uk = Ukrainian */
  languages: Array<'pl' | 'uk' | 'ru'>
  languagesConfirmed: boolean
  photo: string | null
}

export const products: Record<ProductId, Product> = {
  trial: { id: 'trial', price: 0, lessonMinutes: 60, lessons: 1, voucher: false, stripePriceId: null },
  lesson1h: { id: 'lesson1h', price: 120, lessonMinutes: 60, lessons: 1, voucher: true, stripePriceId: null },
  lesson2h: { id: 'lesson2h', price: 200, lessonMinutes: 120, lessons: 1, voucher: true, stripePriceId: null },
  start: { id: 'start', price: 720, lessonMinutes: 120, lessons: 4, validityWeeks: 6, validityConfirmed: false, voucher: true, stripePriceId: null },
  stage: { id: 'stage', price: 1490, lessonMinutes: 120, lessons: 8, validityWeeks: null, voucher: true, stripePriceId: null, featured: true },
}

/** Derived prices that the copy refers to. */
export const derivedPrices = {
  startPerLesson: products.start.price / products.start.lessons,
} as const

export type PriceId = ProductId | keyof typeof derivedPrices

export function priceOf(id: PriceId): number {
  return id in products ? products[id as ProductId].price : derivedPrices[id as keyof typeof derivedPrices]
}

export const teachers: Teacher[] = [
  { id: 'main', name: null, firstName: null, gender: null, languages: ['pl', 'uk', 'ru'], languagesConfirmed: false, photo: null },
]

export const studio = {
  name: 'Soft Noize',
  /** Primary domain, no trailing slash. Unconfirmed (see 09). */
  url: 'https://softnoize.pl',
  venue: 'OD NOWA',
  address: {
    street: null as string | null,
    postcode: null as string | null,
    city: 'Wrocław',
    country: 'PL',
  },
  geo: null as { lat: number, lng: number } | null,
  phone: null as string | null,
  email: null as string | null,
  /** Opening hours exactly as in the Google Business Profile, e.g. ['Mo-Fr 10:00-20:00']. */
  openingHours: null as string[] | null,
  /** Usual reply time in hours (contact page). */
  replyHours: null as number | null,
  messengers: {
    whatsapp: null as string | null,
    telegram: null as string | null,
    viber: null as string | null,
  },
  socials: {
    instagram: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
    telegram: null as string | null,
    facebook: null as string | null,
  },
  googleReviewUrl: null as string | null,
  googleMapsEmbedUrl: null as string | null,
  terms: {
    /** Free rescheduling notice in hours. Unconfirmed. */
    rescheduleHours: 24,
    voucherValidityMonths: 6,
    confirmed: false,
  },
  /** Price range for schema.org. */
  priceRange: '0–1490 PLN',
  /** Next karaoke evening (ISO date), null until set. */
  nextStageEvening: null as string | null,
}

/** Which messengers are shown per locale (Viber only on UK pages). */
export const messengersByLocale: Record<Locale, Array<keyof typeof studio.messengers>> = {
  pl: ['whatsapp', 'telegram'],
  ru: ['whatsapp', 'telegram'],
  ua: ['whatsapp', 'telegram', 'viber'],
}

/** Whether the voucher checkout (Stripe) is live. If false, the voucher page falls back to order-by-form. */
export const voucherCheckoutEnabled = (): boolean =>
  Object.values(products).some(p => p.voucher && p.stripePriceId)
