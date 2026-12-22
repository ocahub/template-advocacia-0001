<script setup lang="ts">
// Áreas de atuação em cartões numerados, com o link da página de cada uma.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec a-bg-2">
    <div class="a-wrap">
      <SecHead :p="p" align="split" />
      <div class="a-areas">
        <TButton v-for="(it, i) in p.items" :key="i" :link="it.link" class="a-area" source="areas">
          <span class="a-eb a-eb--plain">{{ String(Number(i) + 1).padStart(2, '0') }}</span>
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Área" />
          <span class="a-rule" />
          <RhText tag="span" class="a-small a-pre a-grow" :path="`items.${i}.text`" :value="it.text" ph="O que atende" ml />
          <span v-if="p.more" class="a-more">{{ company.text(p.more) }} <span class="a-gold" aria-hidden="true">↗</span></span>
        </TButton>
      </div>
    </div>
  </section>
</template>
