<script setup lang="ts">
// Cabeçalho: a marca, o menu e o botão. No celular, o menu vira gaveta. Fica por cima da foto quando a página começa pela abertura.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const route = useRoute()
const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="a-nav" :class="{ 'a-nav--open': open }">
    <div class="a-wrap a-nav__row">
      <NuxtLink to="/" aria-label="Início"><BrandMark /></NuxtLink>
      <nav class="a-menu" aria-label="Menu">
        <TButton v-for="(m, i) in p.menu" :key="i" :link="m.link" source="menu">{{ company.text(m.label) }}</TButton>
      </nav>
      <TButton v-if="p.button" :link="p.link" class="a-btn a-btn--line a-btn--sm a-nav__cta" source="menu">{{ company.text(p.button) }}</TButton>
      <button type="button" class="a-burger" :aria-expanded="open" aria-label="Menu" @click="open = !open"><span /><span /></button>
    </div>
    <nav v-if="open" class="a-wrap a-drawer" aria-label="Menu">
      <TButton v-for="(m, i) in p.menu" :key="i" :link="m.link" source="menu">{{ company.text(m.label) }}</TButton>
      <TButton v-if="p.button" :link="p.link" class="a-btn a-btn--gold" source="menu">{{ company.text(p.button) }}</TButton>
    </nav>
    <p v-if="editing" class="a-wrap a-small">Marca, menu e botão: no painel ao lado.</p>
  </header>
</template>
