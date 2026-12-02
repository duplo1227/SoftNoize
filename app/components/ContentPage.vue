<script setup lang="ts">
// Renders one copy page: SEO from frontmatter, sections from the markdown body,
// extra page-specific blocks via slots.
import type { PageId } from '~/config/routes'
import { PAGE_KEY } from '~/utils/page'
import type { PageContext } from '~/utils/page'

const props = defineProps<{ pageId: PageId }>()

const page = await usePage(props.pageId)
const teacherText = useTeacherText()

usePageSeo({
  pageId: props.pageId,
  title: page.value!.title,
  description: page.value!.description,
  noindex: page.value!.noindex,
})

const ctx = computed<PageContext>(() => ({
  pageId: props.pageId,
  h1: teacherText(page.value!.h1),
  faq: page.value!.faq,
}))
provide(PAGE_KEY, ctx)
</script>

<template>
  <div class="content-page" :class="`page-${props.pageId}`">
    <ContentRenderer v-if="page" :value="page" class="contents" />
    <slot />
  </div>
</template>
