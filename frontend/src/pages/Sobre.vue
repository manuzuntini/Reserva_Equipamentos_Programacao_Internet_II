<!-- frontend/src/pages/Sobre.vue -->
<template>
  <v-card class="border-soft rounded-2xl">
    <!-- Cabeçalho -->
    <v-card-title class="d-flex align-center ga-3">
      <v-avatar size="32" color="primary"><v-icon>mdi-information-outline</v-icon></v-avatar>
      <div class="d-flex flex-column">
        <span class="text-h6">Sobre o Sistema</span>
        <span class="text-caption text-medium-emphasis">Projeto prático full stack para Programação para Internet II</span>
      </div>
      <v-spacer />
      <v-chip variant="tonal" size="small" class="font-weight-medium">v2.0 • Prisma + JWT</v-chip>
    </v-card-title>

    <v-divider />

    <v-card-text class="pt-6">
      <v-row class="g-6">
        <!-- Coluna esquerda -->
        <v-col cols="12" md="6">
          <!-- O que é -->
          <v-sheet color="surface" class="section rounded-xl pa-5 border-soft">
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon>mdi-book-open-variant</v-icon>
              <span class="text-subtitle-1 font-weight-medium">O que é</span>
            </div>
            <p class="text-body-2 mb-0">
              Aplicação web para <strong>cadastrar</strong>, <strong>listar</strong>, <strong>editar</strong>, <strong>remover</strong> e <strong>reservar</strong> equipamentos de laboratório, usando frontend integrado a uma API REST com autenticação.
            </p>
          </v-sheet>

          <!-- Antes de começar -->
          <v-sheet color="surface" class="section rounded-xl pa-5 border-soft mt-4">
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon>mdi-clipboard-text-outline</v-icon>
              <span class="text-subtitle-1 font-weight-medium">Antes de começar</span>
            </div>
            <v-list density="compact" bg-color="transparent">
              <v-list-item
                v-for="(i, idx) in preReqs" :key="idx"
                :prepend-icon="i.icon" :title="i.title" :subtitle="i.subtitle"
              />
            </v-list>
          </v-sheet>

          <!-- Dicas rápidas -->
          <v-sheet color="surface" class="section rounded-xl pa-5 border-soft mt-4">
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon>mdi-lightbulb-on-outline</v-icon>
              <span class="text-subtitle-1 font-weight-medium">Dicas rápidas</span>
            </div>
            <v-list density="compact" bg-color="transparent">
              <v-list-item
                v-for="(t, idx) in tips" :key="idx"
                :prepend-icon="t.icon" :title="t.title" :subtitle="t.subtitle"
              />
            </v-list>
          </v-sheet>
        </v-col>

        <!-- Coluna direita -->
        <v-col cols="12" md="6">
          <!-- Passo a passo (cards) -->
          <v-sheet color="surface" class="section rounded-xl pa-5 border-soft">
            <div class="d-flex align-center ga-2 mb-4">
              <v-icon>mdi-steps</v-icon>
              <span class="text-subtitle-1 font-weight-medium">Passo a passo</span>
            </div>

            <v-row class="g-3">
              <v-col v-for="(s, idx) in steps" :key="idx" cols="12">
                <v-card variant="outlined" class="rounded-xl border-soft">
                  <v-card-text class="d-flex ga-4 align-start">
                    <v-avatar size="36" :color="s.color" class="shrink-0">
                      <v-icon>{{ s.icon }}</v-icon>
                    </v-avatar>
                    <div>
                      <div class="text-subtitle-2 font-weight-medium">{{ idx + 1 }}. {{ s.title }}</div>
                      <div class="text-body-2 text-medium-emphasis">{{ s.desc }}</div>
                    </div>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-sheet>

          <!-- Erros comuns -->
          <v-sheet color="surface" class="section rounded-xl pa-5 border-soft mt-4">
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon>mdi-alert-circle-outline</v-icon>
              <span class="text-subtitle-1 font-weight-medium">Erros comuns (e como evitar)</span>
            </div>
            <v-list density="compact" bg-color="transparent">
              <v-list-item
                v-for="(e, idx) in pitfalls" :key="idx"
                :prepend-icon="e.icon" :title="e.title" :subtitle="e.subtitle"
              />
            </v-list>
          </v-sheet>
        </v-col>
      </v-row>

      <!-- Equipe & Créditos -->
      <v-sheet color="surface" class="rounded-xl pa-5 border-soft mt-6">
        <div class="d-flex align-center ga-2 mb-2">
          <v-icon>mdi-account-group-outline</v-icon>
          <span class="text-subtitle-1 font-weight-medium">Equipe & Créditos</span>
        </div>
        <v-list density="comfortable" bg-color="transparent">
          <v-list-item
            prepend-icon="mdi-account-badge-outline"
            title="CARLOS EDUARDO"
            subtitle="Discente"
          />
          <v-divider class="my-2" />
          <v-list-item
            prepend-icon="mdi-school-outline"
            title="Programação para Internet II"
            subtitle="Projeto acadêmico — Reserva e gerenciamento de equipamentos"
          />
        </v-list>
      </v-sheet>

      <!-- Contato -->
      <v-sheet color="surface" class="rounded-xl pa-5 border-soft mt-6">
        <div class="d-flex align-center ga-2 mb-2">
          <v-icon>mdi-lifebuoy</v-icon>
          <span class="text-subtitle-1 font-weight-medium">Ajuda & Contato</span>
        </div>
        <div class="text-body-2">
          Precisa de suporte? Fale com a equipe responsável pelo laboratório.<br>
          <strong>Uso:</strong> faça login para acessar o controle de equipamentos e operações protegidas
        </div>
      </v-sheet>
    </v-card-text>
  </v-card>
</template>

<script setup>
// conteúdo textual (fácil de manter/ajustar)
const preReqs = [
  { icon: 'mdi-form-textbox',       title: 'Cadastro mínimo', subtitle: 'Preencha Nome, Categoria e Patrimônio (se existir).' },
  { icon: 'mdi-shape-outline',      title: 'Categorias organizadas', subtitle: 'Use categorias claras (ex.: Ferramenta, Equipamentos, TI).' },
  { icon: 'mdi-database-outline',   title: 'Dados consistentes', subtitle: 'Evite duplicidades — pesquise antes de cadastrar.' },
]

const steps = [
  {
    icon: 'mdi-plus-box-outline',
    color: 'primary',
    title: 'Cadastrar item',
    desc: 'Na aba Controle, informe os dados do equipamento e clique em “Adicionar”.',
  },
  {
    icon: 'mdi-lock',
    color: 'warning',
    title: 'Reservar (retirar)',
    desc: 'Ao retirar fisicamente o item, altere o status para “reservado” (fica indisponível para outros).',
  },
  {
    icon: 'mdi-lock-open-variant',
    color: 'success',
    title: 'Devolver (liberar)',
    desc: 'Ao devolver, mude o status para “disponível” para que o item volte à listagem de empréstimo.',
  },
]

const tips = [
  { icon: 'mdi-magnify',              title: 'Busca por termo', subtitle: 'Procure por nome, categoria ou patrimônio rapidamente.' },
  { icon: 'mdi-filter-variant',       title: 'Filtros combinados', subtitle: 'Use categoria + status para encontrar itens específicos.' },
  { icon: 'mdi-checkbox-blank-circle', title: 'Cores de status', subtitle: 'Verde: disponível. Vermelho: reservado.' },
]

const pitfalls = [
  { icon: 'mdi-close-octagon-outline', title: 'Não alterar o status na devolução', subtitle: 'Sempre marque como “disponível” ao retornar o item.' },
  { icon: 'mdi-content-duplicate',     title: 'Cadastro duplicado', subtitle: 'Antes de criar, use a busca para verificar se já existe.' },
  { icon: 'mdi-help-circle-outline',   title: 'Patrimônio vazio', subtitle: 'Informe o patrimônio quando houver — ajuda no controle.' },
]
</script>

<style scoped>
.section { transition: background-color .2s ease; }
.section:hover { background-color: rgba(255,255,255,.02); }

/* bordas suaves para combinar com o restante do app */
.border-soft { border: 1px solid rgba(255,255,255,.08); }

/* tipografia sutil */
.text-medium-emphasis { opacity: .8; }
</style>
