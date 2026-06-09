<template>
  <v-container class="crud-wrap" fluid>
    <v-row class="g-6" align="start">
      <!-- ESQUERDA: Formulário -->
      <v-col cols="12" md="5" lg="4" class="d-flex">
        <v-card class="panel form flex-grow-1" elevation="3">
          <v-card-title class="pb-1">
            <div class="text-h6">{{ editing ? 'Editar Equipamento' : 'Adicionar Equipamento' }}</div>
            <div class="text-body-2 text-medium-emphasis mt-1">Campos obrigatórios</div>
          </v-card-title>

          <v-divider class="my-3" />

          <v-card-text>
            <v-form @submit.prevent="onSubmit" v-model="valid" validate-on="submit lazy">
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="form.name"
                    label="Nome *"
                    placeholder="Ex.: Monitor"
                    :rules="[r.required]"
                    variant="solo"
                    density="comfortable"
                    class="flat-input"
                    rounded="xl"
                    hide-details="auto"
                  />
                </v-col>

                <v-col cols="12">
                  <v-text-field
                    v-model="form.type"
                    label="Categoria *"
                    placeholder="Ex.: TI"
                    :rules="[r.required]"
                    variant="solo"
                    density="comfortable"
                    class="flat-input"
                    rounded="xl"
                    hide-details="auto"
                  />
                </v-col>

                <v-col cols="12">
                  <v-text-field
                    v-model="form.serial"
                    label="Patrimônio"
                    placeholder="Ex.: UNEMAT-1234"
                    variant="solo"
                    density="comfortable"
                    class="flat-input"
                    rounded="xl"
                    hide-details="auto"
                  />
                </v-col>

                <v-col cols="12">
                  <v-select
                    v-model="form.status"
                    :items="statusOptions"
                    label="Status *"
                    placeholder="Selecione..."
                    :rules="[r.required]"
                    variant="solo"
                    density="comfortable"
                    class="flat-input"
                    rounded="xl"
                    hide-details="auto"
                    clearable
                  />
                </v-col>
              </v-row>

              <!-- ações do form -->
              <div class="form-actions d-flex ga-2">
                <v-btn
                  type="submit"
                  color="primary"
                  :loading="saving"
                  :disabled="saving"
                  size="small"
                  rounded="lg"
                  class="btn-compact"
                >
                  {{ editing ? 'Salvar alterações' : 'Adicionar' }}
                </v-btn>

                <v-btn
                  type="button"
                  variant="text"
                  size="small"
                  rounded="lg"
                  class="btn-compact"
                  @click="resetForm"
                  :disabled="saving"
                >
                  Limpar
                </v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- DIREITA: Lista + Filtros -->
      <v-col cols="12" md="7" lg="8" class="d-flex">
        <v-card class="panel flex-grow-1" elevation="2">
          <v-card-title class="d-flex align-center justify-space-between">
            <span class="text-h6">Equipamentos</span>

            <!-- CountersBar -->
            <CountersBar
              :total="rows.length"
              :disponiveis="stats.disponiveis"
              :reservados="stats.reservados"
            />
          </v-card-title>

          <v-card-subtitle class="px-4 pb-2 pt-0">
            <div class="d-flex ga-2 flex-wrap w-full">
              <!-- ordem: categoria, status, termo -->
              <v-select
                v-model="filters.category"
                :items="['Todas categorias', ...categories]"
                label="Todas categorias"
                density="comfortable"
                variant="solo"
                flat
                hide-details
                class="max-w-200"
              />
              <v-select
                v-model="filters.status"
                :items="['Todos status', ...statusOptions]"
                label="Todos status"
                density="comfortable"
                variant="solo"
                flat
                hide-details
                class="max-w-180"
              />
              <v-text-field
                v-model="term"
                label="Buscar por termo"
                prepend-inner-icon="mdi-magnify"
                variant="solo"
                hide-details
                clearable
                class="flex-1-1 min-w-220"
                density="comfortable"
              />
              <v-btn variant="tonal" @click="clearFilters" class="btn-compact" size="small">Limpar</v-btn>
            </div>
          </v-card-subtitle>

          <v-divider />

          <v-card-text>
            <v-alert
            v-if="store.error.value"
            type="warning"
            variant="tonal"
            class="mb-4"
            :text="store.error.value"
/>
<v-skeleton-loader v-if="!store.loaded.value" type="table" />

            <v-table v-else class="rounded-xl overflow-hidden">
              <thead>
                <tr>
                  <th class="text-medium-emphasis">Nome</th>
                  <th class="text-medium-emphasis">Categoria</th>
                  <th class="text-medium-emphasis">Patrimônio</th>
                  <th class="text-medium-emphasis">Status</th>
                  <th class="text-medium-emphasis" style="width: 140px;">Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(e, idx) in filtered" :key="e.id || ('row-'+idx)">
                  <td class="font-weight-medium">{{ e.name }}</td>
                  <td>{{ e.type }}</td>
                  <td>{{ e.serial || '-' }}</td>

                  <!-- StatusChip -->
                  <td>
                    <StatusChip :status="e.status" />
                  </td>

                  <td class="d-flex ga-1 actions-cell">
                    <v-tooltip text="Editar" location="top">
                      <template #activator="{ props }">
                        <v-btn v-bind="props" icon="mdi-pencil" size="small" variant="text"
                               :title="'Editar ' + e.name" aria-label="Editar"
                               @click="loadToEdit(e)" />
                      </template>
                    </v-tooltip>

                    <v-tooltip text="Remover" location="top">
                      <template #activator="{ props }">
                        <v-btn v-bind="props" icon="mdi-delete" size="small" variant="text" color="error"
                               :title="'Remover ' + e.name" aria-label="Remover"
                               @click="askRemove(e)" />
                      </template>
                    </v-tooltip>

                    <v-tooltip :text="e.status === 'disponível' ? 'Reservar' : 'Liberar'" location="top">
                      <template #activator="{ props }">
                        <v-btn
                          v-bind="props"
                          :icon="e.status === 'disponível' ? 'mdi-lock' : 'mdi-lock-open-variant'"
                          size="small"
                          variant="text"
                          :color="e.status === 'disponível' ? 'warning' : 'success'"
                          :title="e.status === 'disponível' ? 'Reservar' : 'Liberar'"
                          :aria-label="e.status === 'disponível' ? 'Reservar' : 'Liberar'"
                          @click="toggle(e)"
                        />
                      </template>
                    </v-tooltip>
                  </td>
                </tr>

                <tr v-if="filtered.length === 0">
                  <td colspan="5" class="text-center text-medium-emphasis py-6">
                    Nenhum item para exibir.
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

  <!-- Diálogo de confirmação -->
  <v-dialog v-model="confirm" max-width="520">
    <v-card v-if="confirm" class="rounded-xl">
      <v-card-title>Confirmar remoção</v-card-title>
      <v-card-text>Deseja remover <strong>{{ toRemove?.name || '' }}</strong>?</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="tonal" @click="confirm=false" class="btn-compact" size="small">Cancelar</v-btn>
        <v-btn color="red" @click="removeNow" class="btn-compact" size="small">Remover</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <v-snackbar v-model="snack.show" :color="snack.color" timeout="2000">
    {{ snack.text }}
  </v-snackbar>
</template>

<script setup>
import { reactive, ref, onMounted, computed } from 'vue'
import { useStore } from '../composables/useStore'

// componentes
import CountersBar from '../components/CountersBar.vue'
import StatusChip  from '../components/StatusChip.vue'

const store = useStore()

// form
const statusOptions = ['disponível', 'reservado']
const r = { required: v => !!v || 'Obrigatório' }
const valid = ref(false)
const saving = ref(false)
const editing = ref(false)
let editingId = null
const form = reactive({ name: '', type: '', serial: '', status: 'disponível', notes: '' })

// filtros
const term = ref('')
const filters = reactive({ category: 'Todas categorias', status: 'Todos status' })

// estado UI
const confirm = ref(false)
const toRemove = ref(null)
const snack = reactive({ show: false, color: 'success', text: '' })

onMounted(() => { store.load() })

// lista bruta e saneada
const rows = computed(() => {
  const list = Array.isArray(store.equipamentos) ? store.equipamentos : store.equipamentos.value
  if (!Array.isArray(list)) return []
  return list.filter(x => x && typeof x.id === 'string' && x.id.length > 0)
})

// derivadas para filtros
const categories = computed(() => {
  const set = new Set(rows.value.map(x => x.type).filter(Boolean))
  return Array.from(set).sort((a,b)=>a.localeCompare(b))
})

const filtered = computed(() => {
  const t = (term.value || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim()
  return rows.value.filter(e => {
    const byCat  = filters.category === 'Todas categorias' || e.type === filters.category
    const bySt   = filters.status === 'Todos status' || e.status === filters.status
    const byTerm = !t || [e.name, e.type, e.serial].some(v =>
      (v || '').toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(t)
    )
    return byCat && bySt && byTerm
  })
})

const stats = computed(() => ({
  disponiveis: rows.value.filter(x => x.status === 'disponível').length,
  reservados:  rows.value.filter(x => x.status === 'reservado').length,
}))

// ações
function resetForm () {
  editing.value = false
  editingId = null
  Object.assign(form, { name: '', type: '', serial: '', status: 'disponível', notes: '' })
}

function loadToEdit (e) {
  editing.value = true
  editingId = e.id
  Object.assign(form, { ...e })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function onSubmit () {
  if (saving.value) return
  saving.value = true

  try {
    const payload = {
      ...form,
      name: form.name?.trim(),
      type: form.type?.trim(),
      serial: form.serial?.trim() || null,
      notes: form.notes?.trim() || null
    }

    const patrimonioDuplicado = payload.serial && rows.value.some(e =>
      e.serial === payload.serial && e.id !== editingId
    )

    if (patrimonioDuplicado) {
      toast(`Já existe um equipamento cadastrado com o patrimônio ${payload.serial}.`, 'error')
      return
    }

    if (editing.value && editingId) {
      await store.update(editingId, payload)
      toast('Atualizado com sucesso!')
    } else {
      await store.create(payload)
      toast('Adicionado!')
    }

    resetForm()
  } catch (err) {
    console.error('[CRUD] submit error', err)
    toast(getErrorMessage(err), 'error')
  } finally {
    saving.value = false
  }
}

function getErrorMessage (err) {
  return err?.response?.data?.error || err?.response?.data?.message || err?.message || 'Falha ao salvar'
}

function askRemove (e) {
  toRemove.value = e
  confirm.value = true
}

async function removeNow () {
  if (!toRemove.value?.id) { toast('ID inválido', 'error'); confirm.value=false; return }
  try {
    await store.removeById(toRemove.value.id)
    toast('Removido!')
  } catch (e) {
    console.error(e)
    toast('Falha ao remover', 'error')
  } finally {
    confirm.value = false
  }
}

async function toggle (e) {
  if (!e?.id) return
  try {
    await store.toggle(e.id)
    toast(e.status === 'disponível' ? 'Reservado' : 'Liberado')
  } catch (err) {
    console.error(err)
    toast('Falha ao alternar status', 'error')
  }
}

function clearFilters () {
  term.value = ''
  filters.category = 'Todas categorias'
  filters.status   = 'Todos status'
}

function toast (text, color='success') {
  snack.text = text
  snack.color = color
  snack.show = true
}
</script>

<style scoped>
.crud-wrap { padding-top: 8px; }

.panel {
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,.06);
  background-color: rgb(var(--v-theme-surface));
}

/* sticky só em telas grandes para não sobrepor */
@media (min-width: 1280px) {
  .form { position: sticky; top: 12px; }
}

/* inputs flat (cinza escuro) */
.flat-input :deep(.v-field__overlay) { background: rgba(255,255,255,.07) !important; }
.flat-input :deep(.v-field__outline) { display: none; }
.flat-input :deep(.v-field__field) { padding-top: 6px; padding-bottom: 6px; }
.flat-input :deep(.v-label) { opacity: .8; }
.flat-input :deep(.v-field) { border-radius: 14px; }

/* botão menor + respiro do form */
.form-actions { margin-top: 14px; }
.btn-compact  { padding: 0 12px !important; min-height: 32px !important; }

/* filtros */
.max-w-200 { max-width: 200px; }
.max-w-180 { max-width: 180px; }
.min-w-220 { min-width: 220px; }
.flex-1-1  { flex: 1 1 auto; }

.stat { font-weight: 600; }

/* ações minimalistas */
.actions-cell .v-btn { margin-inline: 2px !important; }
</style>
