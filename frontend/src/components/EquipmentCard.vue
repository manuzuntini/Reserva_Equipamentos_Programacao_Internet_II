<template>
  <v-card>
    <v-card-title class="d-flex align-center justify-space-between">
      <div class="d-flex align-center ga-2">
        <v-icon :icon="iconByType" />
        <span class="text-subtitle-1 font-weight-medium">{{ equipamento.name }}</span>
      </div>
      <v-chip :color="equipamento.status === 'disponível' ? 'success' : 'warning'" size="small" label>
        {{ equipamento.status }}
      </v-chip>
    </v-card-title>
    <v-card-text>
      <div class="text-body-2">Categoria: <strong>{{ equipamento.type }}</strong></div>
      <div class="text-body-2" v-if="equipamento.serial">Série: <strong>{{ equipamento.serial }}</strong></div>
      <div class="text-body-2" v-if="equipamento.notes">Obs.: {{ equipamento.notes }}</div>
    </v-card-text>
    <v-card-actions>
      <v-btn size="small" variant="tonal" prepend-icon="mdi-pencil" @click="$emit('edit', equipamento)">Editar</v-btn>
      <v-btn size="small" variant="tonal" color="red" prepend-icon="mdi-delete" @click="$emit('remove', equipamento)">Remover</v-btn>
      <v-spacer />
      <v-btn size="small" :color="equipamento.status === 'disponível' ? 'primary' : 'secondary'"
        prepend-icon="mdi-swap-horizontal" @click="$emit('toggle', equipamento)">
        {{ equipamento.status === 'disponível' ? 'Reservar' : 'Liberar' }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ equipamento: { type: Object, required: true } })
const iconByType = computed(() => {
  const t = (props.equipamento.type || '').toLowerCase()
  if (t.includes('câmera') || t.includes('camera')) return 'mdi-camera'
  if (t.includes('microfone')) return 'mdi-microphone'
  if (t.includes('luz') || t.includes('led')) return 'mdi-lightbulb-on-outline'
  return 'mdi-package-variant-closed'
})
</script>
