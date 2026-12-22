<script setup lang="ts">
// Documento (00066): o texto em vigor de um contrato publicado no site (política de privacidade, termos). Versão nova aparece sem publicar o site de novo.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec">
    <div class="a-wrap a-narrow">
      <SecHead v-if="p.title || editing" :p="{ eyebrow: p.eyebrow, title: p.title }" />
      <RhDocument :id="p.contract" :show-version="p.version !== 'nao'" class="a-body" />
    </div>
  </section>
</template>
