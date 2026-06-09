import api from './http'

export async function listEquipments () {
  const { data } = await api.get('/equipments')
  return data
}

export async function createEquipment (payload) {
  const { data } = await api.post('/equipments', payload)
  return data
}

export async function updateEquipment (id, payload) {
  const { data } = await api.put(`/equipments/${id}`, payload)
  return data
}

export async function deleteEquipment (id) {
  const { data } = await api.delete(`/equipments/${id}`)
  return data
}

export async function toggleEquipmentStatus (id) {
  const { data } = await api.patch(`/equipments/${id}/status`)
  return data
}
