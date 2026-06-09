import { ref, watch, computed } from 'vue'
import {
  listEquipments,
  createEquipment,
  updateEquipment,
  deleteEquipment,
  toggleEquipmentStatus
} from '../api/equipments'

const KEY = 'equipments_cache_v2'

function sanitizeList(list) {
  if (!Array.isArray(list)) return []
  return list.filter(x => x && typeof x.id === 'string' && x.id.length > 0)
}

function saveCache(list) {
  localStorage.setItem(KEY, JSON.stringify(sanitizeList(list)))
}

function readCache() {
  try {
    const raw = localStorage.getItem(KEY)
    return sanitizeList(raw ? JSON.parse(raw) : [])
  } catch {
    return []
  }
}

export function useStore () {
  const equipamentos = ref([])
  const loaded = ref(false)
  const error = ref('')

  async function load () {
    error.value = ''
    loaded.value = false

    try {
      const server = await listEquipments()
      equipamentos.value = sanitizeList(server)
      saveCache(equipamentos.value)
    } catch (e) {
      console.warn('[store] API indisponível, exibindo cache local apenas para consulta.', e)
      equipamentos.value = readCache()
      error.value = 'Não foi possível carregar os dados da API. Exibindo cache local, se existir.'
    } finally {
      loaded.value = true
    }
  }

  async function create (item) {
    const created = await createEquipment(item)
    await load()
    return created
  }

  async function update (id, patch) {
    if (!id) throw new Error('update: id ausente')
    const updated = await updateEquipment(id, patch)
    await load()
    return updated
  }

  async function removeById (id) {
    if (!id) throw new Error('removeById: id ausente')
    const removed = await deleteEquipment(id)
    await load()
    return removed
  }

  async function toggle (id) {
    if (!id) throw new Error('toggle: id ausente')
    const updated = await toggleEquipmentStatus(id)
    await load()
    return updated
  }

  watch(equipamentos, saveCache, { deep: true })

  const count = computed(() => equipamentos.value.length)
  return { equipamentos, loaded, error, load, create, update, removeById, toggle, count }
}
