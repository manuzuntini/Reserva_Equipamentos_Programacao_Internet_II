<template>
  <v-form @submit.prevent="onSubmit" v-model="isValid" validate-on="submit lazy">
    <v-row>
      <v-col cols="12" md="7">
        <v-text-field
          v-model="local.name"
          label="Nome do equipamento"
          prepend-inner-icon="mdi-label"
          :rules="[v => !!v || 'Informe o nome']"
          required
        />
      </v-col>

      <v-col cols="12" md="5">
        <v-text-field
          v-model="local.type"
          label="Categoria/Tipo"
          prepend-inner-icon="mdi-shape"
          :rules="[v => !!v || 'Informe a categoria']"
          required
        />
      </v-col>

      <v-col cols="12" md="6">
        <v-text-field
          v-model="local.serial"
          label="Nº de série / código"
          prepend-inner-icon="mdi-barcode"
        />
      </v-col>

      <v-col cols="12" md="6">
        <v-select
          v-model="local.status"
          :items="['disponível', 'reservado']"
          label="Status"
          prepend-inner-icon="mdi-checkbox-marked-circle-outline"
        />
      </v-col>

      <v-col cols="12">
        <v-textarea
          v-model="local.notes"
          label="Observações"
          rows="3"
          auto-grow
          prepend-inner-icon="mdi-note-text"
        />
      </v-col>
    </v-row>

    <div class="d-flex ga-2 mt-1">
      <v-btn
        type="submit"
        color="primary"
        prepend-icon="mdi-content-save"
        :loading="loading"
        :disabled="loading"
      >
        Salvar
      </v-btn>
      <v-btn type="button" variant="tonal" @click="$emit('cancel')" :disabled="loading">
        Cancelar
      </v-btn>
    </div>
  </v-form>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ name: '', type: '', serial: '', status: 'disponível', notes: '' })
  },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'submit', 'cancel'])

const local = reactive({ ...props.modelValue })
const isValid = ref(false)

// mantém o form em sincronia quando abre/edita
watch(() => props.modelValue, (val) => Object.assign(local, val || {}))

function onSubmit () {
  emit('update:modelValue', local)
  emit('submit')
}
</script>
