<script setup lang="ts">
import type { PriceId } from '~/config/studio'

// Inline price from the data file, e.g. :price{id="lesson2h"} -> "200 zł"
const props = defineProps<{ id: PriceId }>()
const { price, formatPrice } = useStudio()
</script>

<template>
  <span class="whitespace-nowrap">{{ formatPrice(price(props.id)) }} zł</span>
</template>
