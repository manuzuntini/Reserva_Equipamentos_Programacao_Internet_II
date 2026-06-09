<template>
  <v-chip :class="klass" size="small" label @click="$emit('toggle')" :ripple="false" :title="label">
    <v-icon size="10" start :color="isDisp ? 'success' : 'error'">mdi-circle</v-icon>
    {{ label }}
  </v-chip>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  status: { type: String, required: true },
  labels: { type: Object, default: () => ({ disponivel: 'Disponível', reservado: 'Reservado' }) },
})
const norm = (s) => (s || '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
const isDisp = computed(() => norm(props.status) === 'disponivel')
const label  = computed(() => isDisp.value ? props.labels.disponivel : props.labels.reservado)
const klass  = computed(() => isDisp.value ? 'ok' : 'warn')
</script>

<style scoped>
.ok   { background: rgba(34,197,94,.12) !important; color: #22c55e !important; }
.warn { background: rgba(244,63,94,.12) !important; color: #f43f5e !important; }
</style>
