<template>
  <v-card class="border-soft">
    <v-card-title class="d-flex align-center ga-2">
      <v-avatar size="28" color="primary"><v-icon>mdi-information-outline</v-icon></v-avatar>
      <span class="text-h6">Sobre o Sistema</span>
    </v-card-title>

    <v-divider />

    <v-card-text class="pt-4">
      <v-row>
        <v-col cols="12" md="6">
          <v-sheet class="pa-4 border-soft rounded-lg" color="surface">
            <div class="text-subtitle-2 text-medium-emphasis mb-2">Informações</div>
            <v-list density="compact" bg-color="transparent">
              <v-list-item title="Aplicação" subtitle="Reserva de Equipamentos (Vue 3 + Vuetify 3)" prepend-icon="mdi-view-dashboard-outline" />
              <v-list-item title="Roteamento" subtitle="vue-router (3+ rotas)" prepend-icon="mdi-transit-connection-variant" />
              <v-list-item title="Persistência" subtitle="API + localStorage (fallback offline)" prepend-icon="mdi-database-outline" />
              <v-list-item title="Acessibilidade" subtitle="Foco visível, tooltips e contraste no tema dark" prepend-icon="mdi-human-capacity-increase" />
            </v-list>
          </v-sheet>
        </v-col>

        <v-col cols="12" md="6">
          <v-sheet class="pa-4 border-soft rounded-lg" color="surface">
            <div class="text-subtitle-2 text-medium-emphasis mb-2">Regras de Uso</div>
            <v-list density="compact" bg-color="transparent">
              <v-list-item prepend-icon="mdi-check-circle-outline"
                title="Cadastro correto"
                subtitle="Informe nome, categoria e patrimônio (quando houver)."
              />
              <v-list-item prepend-icon="mdi-calendar-clock"
                title="Reserva responsável"
                subtitle="Altere status para 'reservado' apenas quando for utilizar o item."
              />
              <v-list-item prepend-icon="mdi-shield-check"
                title="Devolução"
                subtitle="Ao retornar o equipamento, marque como 'disponível'."
              />
              <v-list-item prepend-icon="mdi-alert-circle-outline"
                title="Ocorrências"
                subtitle="Danificações ou extravios devem ser reportados imediatamente."
              />
            </v-list>
          </v-sheet>
        </v-col>
      </v-row>

      <v-sheet class="pa-4 mt-4 border-soft rounded-lg" color="surface">
        <div class="text-subtitle-2 text-medium-emphasis mb-2">Contato & Suporte</div>
        <div class="text-body-2">
          Dúvidas, sugestões ou problemas? Entre em contato com a equipe responsável pelo laboratório/estúdio.
        </div>
      </v-sheet>
    </v-card-text>
  </v-card>
</template>

<script setup>
// página estática; sem lógica específica
</script>
