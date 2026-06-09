<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="5" lg="4">
      <v-card class="rounded-2xl border-soft" elevation="3">
        <v-card-title class="text-h6">Criar conta</v-card-title>
        <v-card-subtitle>Cadastre um usuário para acessar as rotas protegidas.</v-card-subtitle>

        <v-card-text>
          <v-alert v-if="error" type="error" variant="tonal" class="mb-4" :text="error" />

          <v-form @submit.prevent="onSubmit">
            <v-text-field
              v-model="name"
              label="Nome"
              prepend-inner-icon="mdi-account-outline"
              variant="solo"
              class="mb-3"
              hide-details="auto"
            />

            <v-text-field
              v-model="email"
              label="E-mail"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="solo"
              class="mb-3"
              hide-details="auto"
            />

            <v-text-field
              v-model="password"
              label="Senha"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              variant="solo"
              class="mb-4"
              hint="Mínimo de 6 caracteres"
            />

            <v-btn type="submit" color="primary" block :loading="loading" :disabled="loading">
              Cadastrar
            </v-btn>
          </v-form>
        </v-card-text>

        <v-card-actions class="px-4 pb-4">
          <v-btn variant="text" :to="{ name: 'login' }">Já tenho conta</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../api/auth'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function onSubmit () {
  loading.value = true
  error.value = ''
  try {
    await register(name.value, email.value, password.value)
    await router.push({ name: 'crud' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Não foi possível criar a conta.'
  } finally {
    loading.value = false
  }
}
</script>
