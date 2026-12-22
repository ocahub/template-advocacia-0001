<script setup lang="ts">
// Os dois botões de uma seção: o dourado e o de contorno.
defineProps<{ p: Record<string, any>, source?: string }>()
const company = useRhCompany()
</script>

<template>
  <div v-if="p.button || p.button2" class="a-actions">
    <TButton v-if="p.button" :link="p.link" :message="company.text(p.message)" class="a-btn a-btn--gold" :source="source">{{ company.text(p.button) }} <span aria-hidden="true">→</span></TButton>
    <TButton v-if="p.button2" :link="p.link2" :message="company.text(p.message)" class="a-btn a-btn--line" :source="source">{{ company.text(p.button2) }}</TButton>
  </div>
</template>
