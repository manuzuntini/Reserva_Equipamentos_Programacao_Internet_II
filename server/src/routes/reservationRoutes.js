import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { authRequired } from '../middlewares/auth.js'

const router = Router()

function normalizeReservation(reservation) {
  return {
    id: reservation.id,
    equipamento_id: reservation.equipmentId,
    equipamento_nome: reservation.equipment?.name,
    usuario_id: reservation.userId,
    usuario_nome: reservation.user?.name,
    email: reservation.user?.email,
    inicio: reservation.start,
    fim: reservation.end,
    status: reservation.status
  }
}

router.get('/', authRequired, async (_req, res, next) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: { equipment: true, user: true },
      orderBy: { start: 'desc' }
    })
    return res.json(reservations.map(normalizeReservation))
  } catch (error) {
    return next(error)
  }
})

router.post('/', authRequired, async (req, res, next) => {
  try {
    const { equipamento_id, inicio, fim } = req.body || {}
    if (!equipamento_id || !inicio || !fim) {
      return res.status(400).json({ error: 'Campos obrigatórios: equipamento_id, inicio e fim.' })
    }

    const start = new Date(inicio)
    const end = new Date(fim)
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start >= end) {
      return res.status(400).json({ error: 'Período de reserva inválido.' })
    }

    const equipment = await prisma.equipment.findUnique({ where: { id: equipamento_id } })
    if (!equipment) return res.status(404).json({ error: 'Equipamento não encontrado.' })

    const conflict = await prisma.reservation.findFirst({
      where: {
        equipmentId: equipamento_id,
        status: 'ativa',
        start: { lt: end },
        end: { gt: start }
      }
    })

    if (conflict) {
      return res.status(409).json({ error: 'Equipamento já reservado nesse período.' })
    }

    const reservation = await prisma.$transaction(async (tx) => {
      const created = await tx.reservation.create({
        data: {
          equipmentId: equipamento_id,
          userId: req.user.id,
          start,
          end,
          status: 'ativa'
        },
        include: { equipment: true, user: true }
      })

      await tx.equipment.update({
        where: { id: equipamento_id },
        data: { status: 'reservado' }
      })

      return created
    })

    return res.status(201).json(normalizeReservation(reservation))
  } catch (error) {
    return next(error)
  }
})

router.patch('/:id/close', authRequired, async (req, res, next) => {
  try {
    const status = req.body?.status || 'concluída'
    if (!['concluída', 'cancelada'].includes(status)) {
      return res.status(400).json({ error: 'status deve ser concluída ou cancelada.' })
    }

    const exists = await prisma.reservation.findUnique({ where: { id: req.params.id } })
    if (!exists) return res.status(404).json({ error: 'Reserva não encontrada.' })

    const reservation = await prisma.$transaction(async (tx) => {
      const updated = await tx.reservation.update({
        where: { id: req.params.id },
        data: { status },
        include: { equipment: true, user: true }
      })

      await tx.equipment.update({
        where: { id: updated.equipmentId },
        data: { status: 'disponível' }
      })

      return updated
    })

    return res.json(normalizeReservation(reservation))
  } catch (error) {
    return next(error)
  }
})

export default router
