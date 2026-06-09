<template>
  <v-app>
    <v-app-bar color="surface" flat class="px-3 border-soft">
      <div class="d-flex align-center ga-3">
        <v-avatar size="32" color="primary">
          <v-icon>mdi-warehouse</v-icon>
        </v-avatar>
        <v-toolbar-title class="text-subtitle-1 font-weight-bold">
          Reserva de Equipamentos
        </v-toolbar-title>
      </div>

      <v-spacer />

      <v-btn variant="text" :to="{ name: 'listagem' }">Listagem</v-btn>
      <v-btn variant="text" :to="{ name: 'crud' }">Controle</v-btn>
      <v-btn variant="text" :to="{ name: 'sobre' }">Sobre</v-btn>

      <v-divider vertical inset class="mx-3" />

      <template v-if="loggedIn">
        <v-chip size="small" variant="tonal" class="mr-2" prepend-icon="mdi-account">
          {{ user?.name || 'Usuário' }}
        </v-chip>
        <v-btn variant="text" @click="sair">Sair</v-btn>
      </template>
      <template v-else>
        <v-btn variant="text" :to="{ name: 'login' }">Entrar</v-btn>
      </template>

      <v-btn icon @click="toggleTheme" :title="isDark ? 'Tema claro' : 'Tema escuro'">
        <v-icon>{{ isDark ? 'mdi-white-balance-sunny' : 'mdi-weather-night' }}</v-icon>
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="py-8">
        <router-view />
      </v-container>
    </v-main>

    <v-footer app color="transparent" class="px-6">
      <div class="text-caption text-medium-emphasis">
        © Laboratório 2026 • Programação para Internet II
      </div>
    </v-footer>
  </v-app>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from 'vuetify'
import { getCurrentUser, isAuthenticated, logout } from './api/auth'

const router = useRouter()
const theme = useTheme()
const isDark = computed(() => theme.global.current.value.dark)
const loggedIn = ref(isAuthenticated())
const user = ref(getCurrentUser())

function syncAuth () {
  loggedIn.value = isAuthenticated()
  user.value = getCurrentUser()
}

function sair () {
  logout()
  syncAuth()
  router.push({ name: 'login' })
}

function toggleTheme () {
  theme.global.name.value = isDark.value ? 'lightCustom' : 'darkCustom'
}

onMounted(() => window.addEventListener('auth-changed', syncAuth))
onUnmounted(() => window.removeEventListener('auth-changed', syncAuth))
</script>

<style scoped>
.border-soft { border-bottom: 1px solid rgba(255,255,255,.06); }
</style>
