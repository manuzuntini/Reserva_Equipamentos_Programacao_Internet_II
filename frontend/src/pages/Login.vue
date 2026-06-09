<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="5" lg="4">
      <v-card class="rounded-2xl border-soft" elevation="3">
        <v-card-title class="text-h6">Entrar no sistema</v-card-title>
        <v-card-subtitle>Use uma conta cadastrada para gerenciar os equipamentos.</v-card-subtitle>

        <v-card-text>
          <v-alert v-if="error" type="error" variant="tonal" class="mb-4" :text="error" />

          <v-form @submit.prevent="onSubmit">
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
              hide-details="auto"
            />

            <v-btn type="submit" color="primary" block :loading="loading" :disabled="loading">
              Entrar
            </v-btn>
          </v-form>

          <div class="text-caption text-medium-emphasis mt-4">
            Login de teste após executar o seed: <strong>admin@unemat.br</strong> / <strong>123456</strong>
          </div>
        </v-card-text>

        <v-card-actions class="px-4 pb-4">
          <v-btn variant="text" :to="{ name: 'cadastro' }">Criar conta</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../api/auth'

const router = useRouter()
const route = useRoute()
const email = ref('admin@unemat.br')
const password = ref('123456')
const loading = ref(false)
const error = ref('')

async function onSubmit () {
  loading.value = true
  error.value = ''
  try {
    await login(email.value, password.value)
    await router.push(route.query.redirect || { name: 'crud' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Não foi possível fazer login.'
  } finally {
    loading.value = false
  }
}
</script>
