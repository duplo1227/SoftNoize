<script setup lang="ts">
// Contact block as separate lines from the data file (NAP = Google Business Profile).
const { t } = useI18n()
const { studio, messengers } = useStudio()
</script>

<template>
  <div class="contact-details not-prose grid gap-4 rounded border border-surface-container-highest bg-surface p-6 text-[17px] text-on-surface-variant sm:grid-cols-2 md:p-8">
    <p class="font-serif text-headline-sm text-on-surface sm:col-span-2">{{ t('contact.heading') }}</p>
    <SiteContactLine icon="material-symbols:location-on-outline">
      <span class="block text-label-sm uppercase text-on-surface">{{ t('contact.address') }}</span>
      <SiteAddress />
    </SiteContactLine>
    <SiteContactLine icon="material-symbols:call-outline">
      <span class="block text-label-sm uppercase text-on-surface">{{ t('contact.phone') }}</span>
      <SitePhoneLink />
    </SiteContactLine>
    <SiteContactLine icon="material-symbols:chat-outline">
      <span class="mb-1 block text-label-sm uppercase text-on-surface">{{ t('contact.messengers') }}</span>
      <span class="flex flex-wrap gap-2">
        <SiteMessengerChip v-for="m in messengers" :key="m" :kind="m" location="contact" />
      </span>
    </SiteContactLine>
    <SiteContactLine icon="material-symbols:mail-outline">
      <span class="block text-label-sm uppercase text-on-surface">{{ t('contact.email') }}</span>
      <a v-if="studio.email" :href="`mailto:${studio.email}`" class="link-text">{{ studio.email }}</a>
      <SiteTodo v-else :text="t('todo.email')" />
    </SiteContactLine>
    <SiteContactLine icon="material-symbols:schedule-outline" class="sm:col-span-2">
      <span class="block text-label-sm uppercase text-on-surface">{{ t('contact.hours') }}</span>
      <span v-if="studio.openingHours">{{ studio.openingHours.join(', ') }}</span>
      <SiteTodo v-else :text="t('todo.hours')" />
    </SiteContactLine>
  </div>
</template>
