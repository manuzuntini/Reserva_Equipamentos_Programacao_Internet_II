<template>
  <div class="d-flex ga-2 flex-wrap">
    <v-chip variant="tonal" size="small">Total: <strong class="ml-1">{{ total }}</strong></v-chip>
    <v-chip variant="tonal" size="small">Disponíveis: <strong class="ml-1">{{ disponiveis }}</strong></v-chip>
    <v-chip variant="tonal" size="small">Reservados: <strong class="ml-1">{{ reservados }}</strong></v-chip>
  </div>
</template>

<script setup>
defineProps({ total: Number, disponiveis: Number, reservados: Number })
</script>
