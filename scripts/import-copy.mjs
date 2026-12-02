// One-off importer: turns mdreadme/05–07 (page copy) + 04 (SEO) into
// content/{locale}/{pageId}.md files for Nuxt Content.
//
// Conventions converted (see mdreadme/README.md):
//   **[Label]**            -> :cta-button{label action}
//   [WhatsApp] etc.        -> :messenger-link{kind label}
//   [media note]           -> ::media-placeholder{kind}
//   [unknown fact]         -> :todo[...]  (visible placeholder)
//   120 zł etc.            -> :price{id}  (rendered from app/config/studio.ts)
//   FAQ (bold Q + answer)  -> frontmatter `faq` + ::faq-block
//   price tables           -> ::price-table (data-driven)
//   "> Developer note:"    -> dropped
//
// After the first import, content/ is the source of truth. Re-running this
// script overwrites content/{pl,ru,ua}/*.md.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docs = join(root, 'mdreadme')

const PAGE_IDS = ['home', 'vocal', 'mix', 'voice', 'solfege', 'prices', 'trial', 'stage', 'voucher', 'about', 'reviews', 'contact']
const FILES = { pl: '05-content-pl.md', ru: '06-content-ru.md', ua: '07-content-uk.md' }

// Must match app/config/routes.ts
const ROUTES = {
  home: { pl: '/', ru: '/ru', ua: '/ua' },
  vocal: { pl: '/wokal', ru: '/ru/vokal', ua: '/ua/vokal' },
  mix: { pl: '/spiew-mikstem', ru: '/ru/vokal-mikst', ua: '/ua/vokal-mikst' },
  voice: { pl: '/emisja-glosu', ru: '/ru/postanovka-golosa', ua: '/ua/postanovka-golosu' },
  solfege: { pl: '/solfez', ru: '/ru/solfedzhio', ua: '/ua/solfedzhio' },
  prices: { pl: '/cennik', ru: '/ru/ceny', ua: '/ua/tsiny' },
  trial: { pl: '/lekcja-probna', ru: '/ru/probnyy-urok', ua: '/ua/probnyi-urok' },
  stage: { pl: '/pierwszy-wystep', ru: '/ru/pervoe-vystuplenie', ua: '/ua/pershyi-vystup' },
  voucher: { pl: '/voucher', ru: '/ru/sertifikat', ua: '/ua/sertyfikat' },
  about: { pl: '/o-mnie', ru: '/ru/o-pedagoge', ua: '/ua/pro-pedahoha' },
  reviews: { pl: '/opinie', ru: '/ru/otzyvy', ua: '/ua/vidhuky' },
  contact: { pl: '/kontakt', ru: '/ru/kontakty', ua: '/ua/kontakty' },
}

// Service terms in list items ("... (emisja głosu)" / "...: mikst") become links.
const TERMS = {
  pl: { 'emisja głosu': 'voice', 'śpiew mikstem': 'mix', 'wokal': 'vocal', 'solfeż': 'solfege', 'pierwszy występ': 'stage' },
  ru: { 'постановка голоса': 'voice', 'микст': 'mix', 'вокал': 'vocal', 'сольфеджио': 'solfege', 'первое выступление': 'stage' },
  ua: { 'постановка голосу': 'voice', 'мікст': 'mix', 'вокал': 'vocal', 'сольфеджіо': 'solfege', 'перший виступ': 'stage' },
}
// Phrases in running text that become internal links (first occurrence only).
const PHRASES = {
  pl: [['w cenniku', 'prices'], ['na stronie Pierwszy występ', 'stage'], ['w regulaminie', 'terms']],
  ru: [['на странице Цены', 'prices'], ['на странице Первое выступление', 'stage'], ['в правилах занятий', 'terms']],
  ua: [['на сторінці Ціни', 'prices'], ['на сторінці Перший виступ', 'stage'], ['у правилах занять', 'terms']],
}
const LEGAL = { terms: { pl: '/regulamin', ru: '/ru/pravila', ua: '/ua/pravyla' } }
const href = (id, loc) => (ROUTES[id] ?? LEGAL[id])[loc]

const PRICE_BY_VALUE = { 120: 'lesson1h', 200: 'lesson2h', 720: 'start', 180: 'startPerLesson', 1490: 'stage' }

// ---------- SEO (04) ----------
function parseSeo() {
  const md = readFileSync(join(docs, '04-seo-per-page.md'), 'utf8').replace(/\\\|/g, '\u0000')
  const out = {}
  for (const block of md.split(/\n## /).slice(1)) {
    const id = block.match(/^([a-z ]+?) —/)?.[1]
    if (!id) continue
    const key = id === 'blog hub' ? 'blog' : id
    const rows = {}
    for (const line of block.split('\n')) {
      const m = line.match(/^\| (Title|Description|H1) \|(.*)\|\s*$/)
      if (!m) continue
      const cells = m[2].split('|').map(c => c.replace(/\u0000/g, '|').replace(/\s*\*\(drafted\)\*\s*/g, '').trim())
      rows[m[1].toLowerCase()] = { pl: cells[0], ru: cells[1], ua: cells[2] }
    }
    if (rows.title) out[key] = rows
  }
  return out
}

// ---------- helpers ----------
const MESSENGER = /^(?:napisz na |написать в |написати у |написати в )?(whatsapp|telegram|viber)$/i

function mediaKind(text) {
  const t = text.toLowerCase()
  if (/przystan|остановк|зупинк/.test(t)) return null // directions: a fact, not media
  if (/mapa|карта|мапа/.test(t)) return 'map'
  if (/widżet|виджет|віджет/.test(t)) return 'reviews'
  if (/podgląd|предпросмотр|превью|попередній перегляд|перегляд/.test(t)) return 'voucher-preview'
  if (/galeri|галере/.test(t)) return 'gallery'
  if (/film|wideo|видео|відео/.test(t)) return 'video'
  if (/zdjęci|фото|nagrani|запис|audio|аудио|аудіо/.test(t)) return /zdjęci|фото/.test(t) ? 'photos' : 'audio'
  if (/opinie|отзыв|відгук/.test(t)) return 'reviews'
  return null
}

const esc = s => s.replace(/"/g, '&quot;')

function ctaAction(pageId, label, loc) {
  const l = label.toLowerCase()
  if (/voucher|сертификат|сертифікат/.test(l)) return 'voucher'
  if (/wyślij|отправить|надіслати/.test(l)) return 'submit'
  return pageId === 'trial' ? 'scroll' : 'trial'
}

function convertInline(line, pageId, loc, used) {
  // CTA buttons
  line = line.replace(/\*\*\[([^\]]+)\]\*\*/g, (_, label) =>
    `:cta-button{label="${esc(label)}" action="${ctaAction(pageId, label, loc)}"}`)
  // remaining [..] placeholders (no markdown links in the copy)
  line = line.replace(/(?<!:todo)\[([^\]]+)\](?!\()/g, (_, inner) => {
    const parts = inner.split('/').map(x => x.trim())
    if (parts.length > 1 && parts.every(x => MESSENGER.test(x)))
      return parts.map(x => `:messenger-link{kind="${x.toLowerCase()}" label="${esc(x)}"}`).join(' · ')
    const m = inner.trim().match(MESSENGER)
    if (m) return `:messenger-link{kind="${m[1].toLowerCase()}" label="${esc(inner.trim())}"}`
    return `:todo[${inner.replace(/\[/g, '(').replace(/\]/g, ')')}]`
  })
  // separators between buttons are handled by layout
  if (line.includes(':cta-button') || line.includes(':messenger-link')) line = line.replace(/ · /g, ' ')
  // prices
  line = line.replace(/(\d{3,4}) zł/g, (all, v) => PRICE_BY_VALUE[v] ? `:price{id="${PRICE_BY_VALUE[v]}"}` : all)
  // internal link phrases
  for (const [phrase, id] of PHRASES[loc]) {
    if (used.has(id) || id === pageId) continue
    if (line.includes(phrase) && !line.startsWith('|')) {
      line = line.replace(phrase, `[${phrase}](${href(id, loc)})`)
      used.add(id)
    }
  }
  return line
}

function linkListItem(line, pageId, loc) {
  const terms = TERMS[loc]
  return line.replace(/(\(|: )([^():]+?)(\)?)\s*$/, (all, open, term, close) => {
    const id = terms[term.trim().toLowerCase()]
    if (!id || id === pageId) return all
    return `${open}[${term}](${href(id, loc)})${close}`
  })
}

// ---------- page conversion ----------
function convertPage(pageId, loc, raw) {
  let lines = raw.split('\n')
  lines = lines.filter(l => !/^\*\*H1:\*\*/.test(l) && !/^> Developer note:/.test(l))

  // split into intro + sections by ###
  const sections = []
  let cur = { heading: null, lines: [] }
  for (const l of lines) {
    if (l.startsWith('### ')) { sections.push(cur); cur = { heading: l.slice(4).trim(), lines: [] } }
    else cur.lines.push(l)
  }
  sections.push(cur)

  const faq = []
  const used = new Set()
  const out = []

  sections.forEach((sec, i) => {
    const body = sec.lines.join('\n').trim()
    const paras = body.split(/\n{2,}/).map(p => p.trim()).filter(Boolean)

    // FAQ section
    const qa = paras.map(p => p.match(/^\*\*(.+?\?)\*\*\s+([\s\S]+)$/))
    if (sec.heading && qa.length > 1 && qa.every(Boolean)) {
      for (const m of qa) faq.push({ q: m[1].trim(), a: convertInline(m[2].trim(), pageId, loc, used).replace(/:todo\[([^\]]+)\]/g, '[$1]') })
      out.push(`::faq-block\n## ${sec.heading}\n::`)
      return
    }

    const converted = []
    let inTable = false
    let tableDone = false
    for (let p of paras) {
      // tables
      if (p.startsWith('|')) {
        if ((pageId === 'prices' || pageId === 'voucher') && !tableDone) {
          converted.push(`:::price-table{variant="${pageId}"}\n:::`)
          tableDone = true
          continue
        }
        converted.push(p.split('\n').map(l => convertInline(l, pageId, loc, used)).join('\n'))
        continue
      }
      // whole-paragraph media notes
      const media = p.match(/^\[([^\]]+)\]$/)
      if (media) {
        const kind = mediaKind(media[1])
        if (kind) { converted.push(`:::media-placeholder{kind="${kind}"}\n${media[1]}\n:::`); continue }
      }
      // contact block (from data file)
      if (pageId === 'contact' && /^\*\*Soft Noize/.test(p)) { converted.push(':::contact-details\n:::'); continue }
      // lists
      if (/^(- |\d+\. )/.test(p)) {
        p = p.split('\n').map(l => /^- /.test(l) ? linkListItem(l, pageId, loc) : l).join('\n')
      }
      converted.push(p.split('\n').map(l => convertInline(l, pageId, loc, used)).join('\n'))
    }

    // contact form section
    if (pageId === 'contact' && sec.heading && converted.some(c => c.includes('action="submit"'))) {
      out.push(`::page-section{variant="form"}\n## ${sec.heading}\n\n:::lead-form\n:::\n::`)
      return
    }

    // intro -> hero
    if (!sec.heading) {
      const blocks = converted.filter(c => c.startsWith(':::'))
      const text = converted.filter(c => !c.startsWith(':::'))
      out.push(`::page-hero\n${text.join('\n\n')}\n::`)
      if (blocks.length) out.push(`::page-section{variant="default"}\n${blocks.join('\n\n')}\n::`)
      return
    }

    // decide wrappers for cards / steps
    const parts = []
    let buffer = []
    const flushCards = () => { if (buffer.length) { parts.push(`:::card-grid\n${buffer.join('\n\n')}\n:::`); buffer = [] } }
    for (const c of converted) {
      const isLeadPara = /^\*\*[^\[*][^*]*\*\*/.test(c) && !c.startsWith('- ')
      if (/^- /.test(c) && c.split('\n').length >= 3) { flushCards(); parts.push(listBlock(c)) }
      else if (/^\d+\. /.test(c)) { flushCards(); parts.push(`:::steps\n${c}\n:::`) }
      else if (isLeadPara) buffer.push(c)
      else { flushCards(); parts.push(c) }
    }
    flushCards()
    // a lone run of one bold paragraph is not a grid
    const final = parts.map(p => p.startsWith(':::card-grid\n**') && p.split('\n\n').length < 2 ? p.replace(/^:::card-grid\n|\n:::$/g, '') : p)

    const isLast = i === sections.length - 1
    const textParas = converted.filter(c => !c.includes(':cta-button') && !c.startsWith(':::'))
    const short = converted.some(c => c.includes(':cta-button')) && textParas.length <= 1 && textParas.join('').length < 140 && !final.some(f => f.startsWith(':::'))
    const variant = isLast && short ? 'cta' : 'default'
    out.push(`::page-section{variant="${variant}"}\n## ${sec.heading}\n\n${final.join('\n\n')}\n::`)
  })

  return { body: out.join('\n\n') + '\n', faq }
}

// A list section: short plain items -> compact check list; otherwise cards.
function listBlock(list) {
  const items = list.split('\n').filter(l => l.startsWith('- '))
  const plain = items.map(l => l.slice(2).replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'))
  if (items.every(l => !l.includes('**') && !l.includes('](')) && plain.every(t => t.length <= 70))
    return `:::check-list\n${list}\n:::`
  // Bold leads become card headings only if every lead is a complete phrase
  // ("Chcesz spróbować?"); otherwise all stay inline so cards look the same.
  const leads = items.map(l => l.match(/^- \*\*([^*]+)\*\*/)?.[1]).filter(Boolean)
  if (leads.length && leads.some(b => !/[.?!:]$/.test(b.trim())))
    list = list.replace(/^- \*\*([^*]+)\*\*/gm, '- **$1**{.inline}')
  return `:::card-grid\n${list}\n:::`
}

function yamlStr(s) { return JSON.stringify(s) }

const seo = parseSeo()
for (const [loc, file] of Object.entries(FILES)) {
  const md = readFileSync(join(docs, file), 'utf8')
  const pages = md.split(/\n## (?=\d+\. )/).slice(1)
  if (pages.length !== PAGE_IDS.length) throw new Error(`${file}: expected ${PAGE_IDS.length} pages, got ${pages.length}`)
  mkdirSync(join(root, 'content', loc), { recursive: true })
  pages.forEach((raw, idx) => {
    const pageId = PAGE_IDS[idx]
    const content = raw.replace(/^[^\n]*\n/, '').replace(/\n---\s*$/, '')
    const { body, faq } = convertPage(pageId, loc, content)
    const s = seo[pageId]
    const fm = [
      '---',
      `pageId: ${pageId}`,
      `title: ${yamlStr(s.title[loc])}`,
      `description: ${yamlStr(s.description[loc])}`,
      `h1: ${yamlStr(s.h1[loc])}`,
      ...(pageId === 'reviews' ? ['noindex: true'] : []),
      ...(faq.length ? ['faq:', ...faq.flatMap(f => [`  - q: ${yamlStr(f.q)}`, `    a: ${yamlStr(f.a)}`])] : []),
      '---',
      '',
    ].join('\n')
    writeFileSync(join(root, 'content', loc, `${pageId}.md`), fm + body)
  })
  console.log(`${loc}: ${pages.length} pages`)
}

// SEO for pages without copy (blog, legal) goes to a JSON the app reads.
writeFileSync(join(root, 'content', 'seo-extra.json'), JSON.stringify({ blog: seo.blog }, null, 2) + '\n')
