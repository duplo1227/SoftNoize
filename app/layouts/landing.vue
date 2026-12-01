<!-- Paid-ads landing layout: logo, language switcher, content, booking, legal links only. -->
<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader minimal />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter minimal />
  </div>
</template>
