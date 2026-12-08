<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
})

const tone = computed(() => {
  const map = {
    草稿: 'muted',
    待审核: 'info',
    已审核: 'teal',
    已过账: 'ok',
    已红冲: 'danger',
    已出库: 'ok',
    已入库: 'ok',
    部分出库: 'warn',
    已退货: 'purple',
  }
  return map[props.text] || 'muted'
})
</script>

<template>
  <span class="tag" :class="tone">{{ text }}</span>
</template>
