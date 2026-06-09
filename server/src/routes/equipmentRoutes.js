import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { authRequired } from '../middlewares/auth.js'

const router = Router()
const VALID_STATUS = ['disponível', 'reservado']

function normalizeEquipment(equipment) {
  if (!equipment) return null
  return {
    id: equipment.id,
    name: equipment.name,
    type: equipment.type,
    serial: equipment.serial,
    status: equipment.status,
    notes: equipment.notes,
    createdAt: equipment.createdAt,
    updatedAt: equipment.updatedAt
  }
}

function validateEquipmentPayload(body, { partial = false } = {}) {
  const errors = []
  const data = {}

  if (!partial || body.name !== undefined) {
    if (!body.name || !String(body.name).trim()) errors.push('name é obrigatório.')
    else data.name = String(body.name).trim()
  }

  if (!partial || body.type !== undefined) {
    if (!body.type || !String(body.type).trim()) errors.push('type é obrigatório.')
    else data.type = String(body.type).trim()
  }

  if (body.serial !== undefined) {
    data.serial = body.serial ? String(body.serial).trim() : null
  }

  if (body.status !== undefined) {
    if (!VALID_STATUS.includes(body.status)) errors.push('status deve ser disponível ou reservado.')
    else data.status = body.status
  } else if (!partial) {
    data.status = 'disponível'
  }

  if (body.notes !== undefined) {
    data.notes = body.notes ? String(body.notes).trim() : null
  }

  return { errors, data }
}

router.get('/', async (_req, res, next) => {
  try {
    const equipments = await prisma.equipment.findMany({ orderBy: { createdAt: 'desc' } })
    return res.json(equipments.map(normalizeEquipment))
  } catch (error) {
    return next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const equipment = await prisma.equipment.findUnique({ where: { id: req.params.id } })
    if (!equipment) return res.status(404).json({ error: 'Equipamento não encontrado.' })
    return res.json(normalizeEquipment(equipment))
  } catch (error) {
    return next(error)
  }
})

router.post('/', authRequired, async (req, res, next) => {
  try {
    const { errors, data } = validateEquipmentPayload(req.body || {})
    if (errors.length) return res.status(400).json({ error: errors.join(' ') })

    const equipment = await prisma.equipment.create({ data })
    return res.status(201).json(normalizeEquipment(equipment))
  } catch (error) {
    return next(error)
  }
})

router.put('/:id', authRequired, async (req, res, next) => {
  try {
    const { errors, data } = validateEquipmentPayload(req.body || {}, { partial: true })
    if (errors.length) return res.status(400).json({ error: errors.join(' ') })

    const exists = await prisma.equipment.findUnique({ where: { id: req.params.id } })
    if (!exists) return res.status(404).json({ error: 'Equipamento não encontrado.' })

    const equipment = await prisma.equipment.update({ where: { id: req.params.id }, data })
    return res.json(normalizeEquipment(equipment))
  } catch (error) {
    return next(error)
  }
})

router.patch('/:id/status', authRequired, async (req, res, next) => {
  try {
    const exists = await prisma.equipment.findUnique({ where: { id: req.params.id } })
    if (!exists) return res.status(404).json({ error: 'Equipamento não encontrado.' })

    const nextStatus = req.body?.status || (exists.status === 'disponível' ? 'reservado' : 'disponível')
    if (!VALID_STATUS.includes(nextStatus)) {
      return res.status(400).json({ error: 'status deve ser disponível ou reservado.' })
    }

    const equipment = await prisma.equipment.update({
      where: { id: req.params.id },
      data: { status: nextStatus }
    })

    return res.json(normalizeEquipment(equipment))
  } catch (error) {
    return next(error)
  }
})

// Compatibilidade com a rota antiga usada pelo projeto original.
router.post('/:id/toggle', authRequired, async (req, res, next) => {
  try {
    const exists = await prisma.equipment.findUnique({ where: { id: req.params.id } })
    if (!exists) return res.status(404).json({ error: 'Equipamento não encontrado.' })

    const nextStatus = exists.status === 'disponível' ? 'reservado' : 'disponível'
    const equipment = await prisma.equipment.update({
      where: { id: req.params.id },
      data: { status: nextStatus }
    })

    return res.json(normalizeEquipment(equipment))
  } catch (error) {
    return next(error)
  }
})

router.delete('/:id', authRequired, async (req, res, next) => {
  try {
    const exists = await prisma.equipment.findUnique({ where: { id: req.params.id } })
    if (!exists) return res.status(404).json({ error: 'Equipamento não encontrado.' })

    await prisma.equipment.delete({ where: { id: req.params.id } })
    return res.json({ ok: true })
  } catch (error) {
    return next(error)
  }
})

export default router
