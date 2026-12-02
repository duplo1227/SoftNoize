<script setup lang="ts">
// Lead form (fallback for booking, contact page). Submitted to Netlify Forms with
// honeypot; Netlify's spam filter runs server-side. Sends language, page and UTM.
const props = withDefaults(defineProps<{ formName?: string, source?: string, plain?: boolean }>(), {
  formName: 'lead',
  source: 'contact',
})

const { t, locale } = useI18n()
const link = usePageLink()
const route = useRoute()
const { track } = useAnalytics()

const fields = reactive({ name: '', contact: '', language: locale.value, message: '', consent: false, botField: '' })
const errors = reactive<Record<string, string>>({})
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')

const uid = useId()
const id = (f: string) => `${uid}-${f}`

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!fields.name.trim()) errors.name = t('form.required')
  const c = fields.contact.trim()
  if (!c) errors.contact = t('form.required')
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) && c.replace(/[^\d]/g, '').length < 9) errors.contact = t('form.invalidContact')
  if (!fields.consent) errors.consent = t('form.consentRequired')
  return Object.keys(errors).length === 0
}

async function submit(e: Event) {
  if (!validate()) {
    nextTick(() => document.querySelector<HTMLElement>(`[aria-invalid="true"]`)?.focus())
    return
  }
  status.value = 'sending'
  // Send every field the form contains (including slot fields such as voucher_product)
  const data = new FormData(e.target as HTMLFormElement)
  data.set('form-name', props.formName)
  data.set('consent', fields.consent ? 'yes' : 'no')
  data.set('utm', utmSummary())
  const body = new URLSearchParams(data as unknown as Record<string, string>)
  try {
    const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
    if (!res.ok) throw new Error(String(res.status))
    status.value = 'success'
    track('form_submit', { form_name: props.formName, form_source: props.source })
  }
  catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div class="lead-form not-prose w-full" :class="props.plain ? '' : 'max-w-2xl'">
    <p v-if="status === 'success'" role="status" class="rounded border border-surface-container-highest bg-surface p-6 text-body-md text-on-surface">
      <Icon name="material-symbols:check-circle-outline" class="mr-2 inline h-6 w-6 text-primary-container" aria-hidden="true" />
      {{ t('form.success') }}
    </p>
    <form
      v-else
      :name="props.formName"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      novalidate
      :class="props.plain ? 'grid gap-5' : 'grid gap-5 rounded border border-surface-container-highest bg-surface-container-low p-space-md md:p-space-lg'"
      @submit.prevent="submit"
    >
      <input type="hidden" name="form-name" :value="props.formName">
      <input type="hidden" name="page_language" :value="locale">
      <input type="hidden" name="page" :value="route.path">
      <input type="hidden" name="source" :value="props.source">
      <input type="hidden" name="utm" value="">
      <p class="hidden" aria-hidden="true">
        <label>{{ t('form.honeypot') }} <input v-model="fields.botField" name="bot-field" tabindex="-1" autocomplete="off"></label>
      </p>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label :for="id('name')" class="field-label">{{ t('form.name') }} *</label>
          <input :id="id('name')" v-model="fields.name" name="name" type="text" autocomplete="name" class="field" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? id('name-err') : undefined">
          <p v-if="errors.name" :id="id('name-err')" class="mt-1 text-[15px] text-error">{{ errors.name }}</p>
        </div>
        <div>
          <label :for="id('contact')" class="field-label">{{ t('form.contact') }} *</label>
          <input :id="id('contact')" v-model="fields.contact" name="contact" type="text" inputmode="email" autocomplete="email" class="field" :aria-invalid="!!errors.contact" :aria-describedby="errors.contact ? id('contact-err') : undefined">
          <p v-if="errors.contact" :id="id('contact-err')" class="mt-1 text-[15px] text-error">{{ errors.contact }}</p>
        </div>
      </div>

      <div>
        <label :for="id('language')" class="field-label">{{ t('form.language') }}</label>
        <select :id="id('language')" v-model="fields.language" name="language" class="field">
          <option value="pl">{{ t('form.langPl') }}</option>
          <option value="ua">{{ t('form.langUk') }}</option>
          <option value="ru">{{ t('form.langRu') }}</option>
        </select>
      </div>

      <slot name="extra" />

      <div>
        <label :for="id('message')" class="field-label">{{ t('form.message') }}</label>
        <textarea :id="id('message')" v-model="fields.message" name="message" rows="4" class="field" :aria-describedby="id('message-hint')" />
        <p :id="id('message-hint')" class="mt-1 text-[15px] text-on-surface-variant">{{ t('form.messageHint') }}</p>
      </div>

      <div>
        <label class="flex cursor-pointer items-start gap-3 text-[16px] leading-relaxed text-on-surface-variant">
          <input v-model="fields.consent" name="consent" type="checkbox" value="yes" class="mt-1 h-5 w-5 shrink-0 accent-primary-container" :aria-invalid="!!errors.consent" :aria-describedby="errors.consent ? id('consent-err') : undefined">
          <span>{{ t('form.consent') }} <NuxtLink :to="link('privacy')" class="link-text">{{ t('form.consentLink') }}</NuxtLink>. *</span>
        </label>
        <p v-if="errors.consent" :id="id('consent-err')" class="mt-1 text-[15px] text-error">{{ errors.consent }}</p>
      </div>

      <p v-if="status === 'error'" role="alert" class="rounded bg-error-container p-4 text-[16px] text-on-error-container">{{ t('form.error') }}</p>

      <button type="submit" class="btn-primary w-full sm:w-fit" :disabled="status === 'sending'">
        {{ status === 'sending' ? t('form.sending') : t('form.submit') }}
      </button>
    </form>
  </div>
</template>
