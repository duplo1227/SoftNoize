// Creates a Stripe Checkout session for a gift voucher (BLIK, Przelewy24, card; PLN).
// Recipient name and wishes travel as metadata to the webhook that issues the PDF.
import Stripe from 'stripe'
import type { Context } from '@netlify/functions'
import { products } from '../../app/config/studio'
import type { ProductId } from '../../app/config/studio'

const LOCALES = new Set(['pl', 'ru', 'ua'])

export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return Response.json({ error: 'Checkout not configured' }, { status: 503 })

  let body: { productId?: string, recipient?: string, message?: string, locale?: string, path?: string, utm?: string }
  try { body = await req.json() }
  catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const product = products[body.productId as ProductId]
  if (!product?.voucher || !product.stripePriceId) return Response.json({ error: 'Unknown voucher' }, { status: 400 })

  const locale = LOCALES.has(body.locale ?? '') ? body.locale! : 'pl'
  const recipient = (body.recipient ?? '').trim().slice(0, 60)
  if (!recipient) return Response.json({ error: 'Recipient required' }, { status: 400 })
  const message = (body.message ?? '').trim().slice(0, 200)
  const path = (body.path ?? '/voucher').startsWith('/') ? body.path! : '/voucher'
  const origin = process.env.URL ?? new URL(req.url).origin

  const stripe = new Stripe(key)
  let session: Stripe.Checkout.Session
  try {
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: product.stripePriceId, quantity: 1 }],
      // currency comes from the Stripe Price (PLN); BLIK and P24 only work with PLN
      allowed_payment_method_types: ['blik', 'p24', 'card'],
      // Stripe Checkout has no Ukrainian UI; 'auto' follows the browser
      locale: locale === 'ua' ? 'auto' : (locale as Stripe.Checkout.SessionCreateParams.Locale),
      customer_creation: 'if_required',
      metadata: { kind: 'voucher', productId: product.id, recipient, message, locale, utm: (body.utm ?? '').slice(0, 450) },
      payment_intent_data: { metadata: { kind: 'voucher', productId: product.id } },
      success_url: `${origin}${path}?checkout=success#voucher-checkout`,
      cancel_url: `${origin}${path}?checkout=cancel#voucher-checkout`,
    })
  }
  catch (err) {
    console.error('Stripe checkout failed', err)
    return Response.json({ error: 'Checkout failed' }, { status: 502 })
  }

  return Response.json({ url: session.url })
}

