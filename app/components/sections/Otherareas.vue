<script setup lang="ts">
// Links para as outras áreas de atuação, em uma linha (a página aberta não aparece).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const route = useRoute()
const links = computed(() => templateLines(p.value.links).filter(l => l.link !== route.path.replace(/\/+$/, '')))
</script>

<template>
  <section :id="p.anchor || undefined" class="a-others">
    <div class="a-wrap">
      <RhText tag="span" class="a-eb a-eb--plain" path="title" :value="p.title" ph="Outras áreas de atuação" />
      <nav :aria-label="p.title || 'Outras áreas'"><TButton v-for="l in links" :key="l.label" :link="l.link" source="outras-areas">{{ company.text(l.label) }}</TButton></nav>
    </div>
  </section>
</template>
