<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { listEquipments } from '../api/equipments'

// componentes reutilizáveis
import CountersBar from '../components/CountersBar.vue'
import StatusChip   from '../components/StatusChip.vue'

const loading = ref(false)
const error = ref('')
const equipamentos = ref([])

const search = ref('')
const categoria = ref(null)
const status = ref(null)

// ===== Helpers de campos (PT/EN) =====
const getId         = (e) => e?.id ?? e?._id ?? getNome(e)
const getNome       = (e) => e?.nome ?? e?.name ?? ''
const getCategoria  = (e) => e?.categoria ?? e?.type ?? e?.category ?? ''
const getStatus     = (e) => e?.status ?? ''
const getPatrimonio = (e) => e?.serial ?? e?.assetTag ?? e?.asset_number ?? '—'

// ===== Filtros =====
const categoriasUnicas = computed(() => {
  const set = new Set(equipamentos.value.map(e => getCategoria(e)).filter(Boolean))
  return Array.from(set).sort()
})
// values coerentes com normalizaStatus()
const statusOptions = [
  { title: 'Disponível', value: 'disponivel' },
  { title: 'Reservado',  value: 'reservado'  },
]

// ===== Contadores =====
const totalCount = computed(() => equipamentos.value.length)
const disponiveisCount = computed(() =>
  equipamentos.value.filter(e => normalizaStatus(getStatus(e)) === 'disponivel').length
)
const emprestadosCount = computed(() =>
  equipamentos.value.filter(e => normalizaStatus(getStatus(e)) === 'reservado').length
)

// ===== Filtro combinado =====
const filtrados = computed(() => {
  const s  = normaliza(search.value)
  const cat = categoria.value
  const st  = status.value // 'disponivel' | 'reservado'

  return equipamentos.value.filter(e => {
    const bySearch = !s  || normaliza(getNome(e)).includes(s)
    const byCat    = !cat || getCategoria(e) === cat
    const byStatus = !st  || normalizaStatus(getStatus(e)) === st
    return bySearch && byCat && byStatus
  })
})

// ===== Dados para a tabela =====
const headers = [
  { title: 'Nome',       key: 'nome',       sortable: true },
  { title: 'Categoria',  key: 'categoria',  sortable: true },
  { title: 'Patrimônio', key: 'patrimonio', sortable: true },
  { title: 'Status',     key: 'status',     sortable: false },
]
const itensTabela = computed(() =>
  filtrados.value.map(e => ({
    id: getId(e),
    nome: getNome(e),
    categoria: getCategoria(e),
    patrimonio: getPatrimonio(e),
    status: getStatus(e),
    _raw: e,
  }))
)

// ===== Utils =====
function normaliza(str) {
  return (str || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
}
function normalizaStatus(st) {
  const s = normaliza(st)
  if (['disponivel', 'disponível', 'available', 'free'].includes(s)) return 'disponivel'
  if (['reservado', 'emprestado', 'booked', 'occupied', 'reserved'].includes(s)) return 'reservado'
  return s
}

// ===== Carregar =====
async function carregar() {
  loading.value = true
  error.value = ''
  try {
    const data = await listEquipments()
    equipamentos.value = Array.isArray(data) ? data : (data?.items || [])
  } catch (e) {
    error.value = 'Falha ao carregar equipamentos.'
  } finally {
    loading.value = false
  }
}

// debounce simples da busca
let t
watch(search, () => { clearTimeout(t); t = setTimeout(() => {}, 200) })

onMounted(carregar)
</script>

<template>
  <v-container fluid class="pa-6">
    <!-- Counters reutilizáveis -->
    <div class="d-flex justify-end mb-3">
      <CountersBar :total="totalCount" :disponiveis="disponiveisCount" :reservados="emprestadosCount" />
    </div>

    <v-card class="rounded-2xl w-100" variant="flat">
      <v-card-title class="d-flex align-center justify-space-between">
        <span class="text-h6">Equipamentos</span>

        <div class="d-flex align-center ga-2" style="max-width: 760px; width: 100%;">
          <v-select
            v-model="categoria"
            :items="categoriasUnicas"
            label="Todas categorias"
            density="comfortable"
            variant="solo"
            hide-details
            clearable
            class="flex-1-1"
          />
          <v-select
            v-model="status"
            :items="statusOptions"
            item-title="title"
            item-value="value"
            label="Todos status"
            density="comfortable"
            variant="solo"
            hide-details
            clearable
            class="flex-1-1"
          />
          <v-btn variant="tonal" @click="categoria=null; status=null; search=''" density="comfortable">
            Limpar
          </v-btn>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pt-4">
        <!-- busca -->
        <v-text-field
          v-model="search"
          label="Buscar por nome do equipamento"
          prepend-inner-icon="mdi-magnify"
          variant="solo"
          hide-details
          clearable
          class="mb-4"
        />

        <!-- estados -->
        <v-alert
          v-if="error"
          type="error"
          class="mb-4"
          :text="error"
          variant="tonal"
        />
        <v-skeleton-loader
          v-if="loading"
          type="table"
          class="rounded-2xl"
        />

        <!-- tabela -->
        <v-data-table
          v-else
          :headers="headers"
          :items="itensTabela"
          density="comfortable"
          hover
          class="rounded-2xl"
          :items-per-page-options="[5,10,25,50]"
          :items-per-page-text="'Itens por página'"
        >
          <template #item.nome="{ item }">
            <strong>{{ item.nome }}</strong>
          </template>

          <!-- Status reutilizável -->
          <template #item.status="{ item }">
            <StatusChip :status="item.status" />
          </template>

          <template #no-data>
            <v-alert variant="tonal" type="info" class="my-4">
              Nenhum resultado. Ajuste os filtros ou a busca para encontrar equipamentos.
            </v-alert>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<style scoped>
.flex-1-1 { flex: 1 1 auto; }
</style>
