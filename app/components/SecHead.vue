<script setup lang="ts">
// O topo de uma seção: chamada pequena com o traço, título (com *destaque*) e o texto ao lado, embaixo ou centralizado.
withDefaults(defineProps<{ p: Record<string, any>, align?: 'left' | 'center' | 'split' }>(), { align: 'left' })
const { editing } = useRhSite()
</script>

<template>
  <div class="a-head" :class="`a-head--${align}`">
    <div class="a-stack">
      <RhText v-if="p.eyebrow || editing" tag="div" class="a-eb" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle path="title" :value="p.title" />
    </div>
    <RhText v-if="p.text || editing" tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
    <slot />
  </div>
</template>
