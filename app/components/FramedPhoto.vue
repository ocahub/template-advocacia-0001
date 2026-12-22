<script setup lang="ts">
// Foto com a moldura fina dourada deslocada (à direita ou à esquerda).
withDefaults(defineProps<{ src?: string | null, alt?: string | null, focus?: string | null, side?: 'dir' | 'esq', ratio?: string, eager?: boolean }>(), { src: '', alt: '', focus: '', side: 'dir', ratio: '4 / 5', eager: false })
</script>

<template>
  <div class="a-framed" :class="`a-framed--${side}`">
    <img v-if="src" :src="src" :alt="alt ?? ''" :style="{ aspectRatio: ratio, objectPosition: focus || undefined }" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined">
    <div v-else class="a-framed__empty" :style="{ aspectRatio: ratio }" />
  </div>
</template>
