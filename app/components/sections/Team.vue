<script setup lang="ts">
// Equipe: o cartão grande do sócio e os retratos dos demais.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec a-bg-2">
    <div class="a-wrap">
      <SecHead :p="p" align="split" />
      <div v-if="p.leadName || editing" class="a-lead-card">
        <div class="a-lead-card__img"><img v-if="p.leadImage" :src="p.leadImage" :alt="p.leadName || ''" :style="{ objectPosition: p.leadFocus || undefined }" loading="lazy"></div>
        <div class="a-lead-card__text">
          <RhText tag="div" class="a-eb a-eb--plain" path="leadRole" :value="p.leadRole" ph="Cargo" />
          <RhText tag="h3" path="leadName" :value="p.leadName" ph="Nome" />
          <RhText tag="p" class="a-body a-pre" path="leadText" :value="p.leadText" ph="Apresentação" ml />
          <TActions :p="{ button2: p.leadButton, link2: p.leadLink }" source="equipe" />
        </div>
      </div>
      <div class="a-team">
        <div v-for="(it, i) in p.items" :key="i">
          <img v-if="it.image" :src="it.image" :alt="it.name || 'Integrante da equipe'" :style="{ objectPosition: it.focus || undefined }" loading="lazy">
          <RhText tag="h3" :path="`items.${i}.name`" :value="it.name" ph="Nome" />
          <RhText tag="span" class="a-eb a-eb--plain" :path="`items.${i}.role`" :value="it.role" ph="Cargo · OAB" />
          <RhText tag="span" class="a-small" :path="`items.${i}.text`" :value="it.text" ph="Áreas em que atua" />
        </div>
      </div>
    </div>
  </section>
</template>
