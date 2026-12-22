<script setup lang="ts">
// Abertura: a foto à direita, com o escuro por cima, a frase em três linhas, os botões e a assinatura.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-hero">
    <img v-if="p.image" class="a-hero__img" :src="p.image" :alt="p.imageAlt || ''" :style="{ objectPosition: p.focus || undefined }" fetchpriority="high">
    <div class="a-hero__shade" />
    <div class="a-wrap a-hero__body">
      <div class="a-hero__text">
        <RhText v-if="p.eyebrow || editing" tag="div" class="a-eb" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" class="a-display" path="title" :value="p.title" />
        <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
        <TActions :p="p" source="abertura" />
      </div>
    </div>
    <RhText v-if="p.signature || editing" tag="div" class="a-hero__sign" path="signature" :value="p.signature" ph="Assinatura (opcional)" />
  </section>
</template>
