<script setup lang="ts">
/**
 * Título com destaque: o que estiver entre *asteriscos* sai em itálico na cor de destaque,
 * e cada linha do campo é uma linha do título. No editor, o texto cru.
 */
const props = withDefaults(defineProps<{ path: string, value?: string | null, tag?: string, ph?: string }>(), { value: '', tag: 'h2', ph: 'Título' })
const { editing } = useRhSite()
const company = useRhCompany()
const parts = computed(() => company.text(props.value).split(/\*([^*]+)\*/).map((text, i) => ({ text, em: i % 2 === 1 })).filter(p => p.text))
</script>

<template>
  <RhText v-if="editing" :tag="tag" class="a-pre" :path="path" :value="value" :ph="ph" ml />
  <component :is="tag" v-else class="a-pre"><template v-for="(p, i) in parts" :key="i"><em v-if="p.em">{{ p.text }}</em><template v-else>{{ p.text }}</template></template></component>
</template>
