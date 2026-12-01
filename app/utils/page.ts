import type { InjectionKey, Ref } from 'vue'
import type { PageId } from '~/config/routes'

export interface PageContext {
  pageId: PageId
  h1: string
  faq?: Array<{ q: string, a: string }>
}

export const PAGE_KEY: InjectionKey<Ref<PageContext>> = Symbol('page')

export function usePageContext() {
  const ctx = inject(PAGE_KEY, null)
  if (!ctx) throw new Error('usePageContext() used outside of <ContentPage>')
  return ctx
}

/** Split "text [label](url) more [placeholder]" into renderable segments. */
export type Segment = { type: 'text', value: string } | { type: 'link', value: string, href: string } | { type: 'todo', value: string }

export function parseInline(text: string): Segment[] {
  const out: Segment[] = []
  const re = /\[([^\]]+)\](?:\(([^)]+)\))?/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push({ type: 'text', value: text.slice(last, m.index) })
    out.push(m[2] ? { type: 'link', value: m[1]!, href: m[2] } : { type: 'todo', value: m[1]! })
    last = m.index! + m[0].length
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) })
  return out
}

export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
