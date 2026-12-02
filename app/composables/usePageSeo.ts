import { NOINDEX_PAGES } from '~/config/routes'
import type { PageId } from '~/config/routes'

interface SeoInput {
  pageId: PageId
  title: string
  description: string
  noindex?: boolean
}

/** Replaces teacher-name placeholders with the real name once it is in the data file. */
export function useTeacherText() {
  const { teacher } = useStudio()
  return (text: string) => {
    let out = text
    if (teacher.name) out = out.replace(/\[(Imię Nazwisko|Имя Фамилия|Ім'я Прізвище)\]/g, teacher.name)
    if (teacher.firstName) out = out.replace(/\[(Imię|Имя|Ім'я)\]/g, teacher.firstName)
    return out
  }
}

/** Title, description, robots, breadcrumbs and page-type state for analytics. */
export function usePageSeo(input: SeoInput) {
  const teacherText = useTeacherText()
  const { t } = useI18n()
  const link = usePageLink()
  const route = useRoute()

  const title = teacherText(input.title)
  const noindex = input.noindex || NOINDEX_PAGES.includes(input.pageId)

  useSeoMeta({
    title,
    description: input.description,
    ogTitle: title,
    ogDescription: input.description,
    ogType: 'website',
    ogImage: { url: '/og-image.png', width: 1200, height: 630, alt: 'Soft Noize' },
    twitterCard: 'summary_large_image',
    robots: noindex ? 'noindex, follow' : 'index, follow',
  })

  // BreadcrumbList on every page
  const crumbs = [{ name: t('nav.home'), item: link('home') }]
  if (input.pageId !== 'home') {
    crumbs.push({ name: t(`nav.${input.pageId}`, title.split(' | ')[0] ?? title), item: route.path })
  }
  useSchemaOrg([defineBreadcrumb({ itemListElement: crumbs })])

  return { title, noindex, crumbs }
}
