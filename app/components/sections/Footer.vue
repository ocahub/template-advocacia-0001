<script setup lang="ts">
// Rodapé: a marca, até 4 colunas (endereços, contato), a linha final com os links legais e as preferências de cookies e o WhatsApp flutuante.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { editing } = useRhSite()
const legal = computed(() => templateLines(p.value.legalLinks))
const social = computed(() => templateLines(p.value.social))
</script>

<template>
  <footer class="a-foot">
    <div class="a-wrap a-foot__cols">
      <div>
        <RhText tag="div" class="a-foot__name" path="name" :value="p.name || store?.name" ph="Nome" />
        <RhText tag="div" class="a-foot__tag" path="tagline" :value="p.tagline" ph="Linha de apoio" />
      </div>
      <div v-for="(c, i) in p.columns" :key="i">
        <RhText tag="div" class="a-eb a-eb--plain" :path="`columns.${i}.title`" :value="c.title" ph="Título" />
        <RhText tag="div" class="a-pre" :path="`columns.${i}.text`" :value="c.text" ph="Texto" ml />
        <div v-if="i === p.columns.length - 1 && social.length" class="a-foot__social">
          <template v-for="(l, k) in social" :key="k"><span v-if="k" aria-hidden="true"> · </span><TButton v-if="l.link" :link="l.link" source="rodape">{{ l.label }}</TButton><span v-else>{{ l.label }}</span></template>
        </div>
      </div>
    </div>
    <div class="a-wrap a-legal">
      <span>© {{ new Date().getFullYear() }} {{ company.text(p.copyright) || store?.name }}</span>
      <span class="a-legal__links">
        <template v-for="(l, i) in legal" :key="i"><TButton v-if="l.link" :link="l.link" source="rodape">{{ company.text(l.label) }}</TButton><span v-else>{{ company.text(l.label) }}</span></template>
        <RhCookiePreferences />
      </span>
    </div>
    <RhWhatsappButton v-if="p.floating === 'sim' && company.values.value.whatsapp && !editing" class="a-wa" source="flutuante" aria-label="Fale no WhatsApp"><WhatsIcon /></RhWhatsappButton>
  </footer>
</template>
