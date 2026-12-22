<script setup lang="ts">
// A marca: a imagem do logotipo ou o nome em letra de título com a linha de apoio. Vazio: o nome da loja.
const { global } = useRhSite()
const store = useRhStore()
const company = useRhCompany()
const p = computed(() => (global('header')?.props ?? {}) as Record<string, any>)
const name = computed(() => company.text(p.value.logo) || store.value?.name || '')
</script>

<template>
  <span class="a-brand">
    <img v-if="p.logoImage" :src="p.logoImage" :alt="name">
    <template v-else><span class="a-brand__name">{{ name }}</span><span v-if="p.tagline" class="a-brand__tag">{{ company.text(p.tagline) }}</span></template>
  </span>
</template>
