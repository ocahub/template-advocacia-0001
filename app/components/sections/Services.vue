<script setup lang="ts">
// O que a área atende: título ao lado e a lista numerada.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec a-bg-2">
    <div class="a-wrap a-aside a-aside--wide">
      <SecHead :p="p" class="a-head--flush" />
      <ol class="a-services">
        <li v-for="(it, i) in p.items" :key="i">
          <span class="a-eb a-eb--plain">{{ String(Number(i) + 1).padStart(2, '0') }}</span>
          <div><RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Serviço" /><RhText v-if="it.text || editing" tag="span" class="a-small a-pre" :path="`items.${i}.text`" :value="it.text" ph="Descrição" ml /></div>
        </li>
      </ol>
    </div>
  </section>
</template>
