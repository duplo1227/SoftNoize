<script setup lang="ts">
const props = defineProps<{
  kind: 'whatsapp' | 'telegram' | 'viber'
  label?: string
  location?: string
  /** "chip" (footer), "button" (CTA rows) or "link" (inline text) */
  variant?: 'chip' | 'button' | 'link'
}>()

const { t } = useI18n()
const { messengerUrl } = useStudio()
const { track } = useAnalytics()

const url = computed(() => messengerUrl(props.kind))
const text = computed(() => props.label || t(`messenger.${props.kind}`))
const icons = { whatsapp: 'material-symbols:chat-outline', telegram: 'material-symbols:send-outline', viber: 'material-symbols:call-outline' }

const classes = computed(() => ({
  chip: 'inline-flex min-h-9 items-center gap-1.5 rounded border border-surface-container-highest bg-surface px-2.5 text-label-sm text-on-surface hover:border-outline-variant',
  button: 'btn-secondary',
  link: 'link-text',
}[props.variant ?? 'chip']))
</script>

<template>
  <a
    v-if="url"
    :href="url"
    target="_blank"
    rel="noopener"
    :class="classes"
    @click="track(`${props.kind}_click`, { cta_location: props.location })"
  >
    <Icon v-if="props.variant !== 'link'" :name="icons[props.kind]" class="h-4 w-4 text-primary-container" aria-hidden="true" />
    {{ text }}
  </a>
  <span v-else :class="classes" class="cursor-default">
    <Icon v-if="props.variant !== 'link'" :name="icons[props.kind]" class="h-4 w-4 text-primary-container" aria-hidden="true" />
    {{ text }} <SiteTodo :text="t('todo.link')" />
  </span>
</template>
