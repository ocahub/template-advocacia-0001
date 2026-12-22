<script setup lang="ts">
// Perguntas frequentes que abrem e fecham.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone !== 'fundo' }">
    <div class="a-wrap a-aside a-aside--wide">
      <SecHead :p="p" class="a-head--flush" />
      <div class="a-faq">
        <details v-for="(it, i) in p.items" :key="i" :open="editing || i === 0">
          <summary><RhText tag="h3" :path="`items.${i}.q`" :value="it.q" ph="Pergunta" /></summary>
          <RhText tag="p" class="a-body a-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
        </details>
      </div>
    </div>
  </section>
</template>
