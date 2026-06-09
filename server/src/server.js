import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import equipmentRoutes from './routes/equipmentRoutes.js'
import reservationRoutes from './routes/reservationRoutes.js'

const app = express()
const allowedOrigin = process.env.CORS_ORIGIN || '*'

app.use(cors({ origin: allowedOrigin === '*' ? true : allowedOrigin }))
app.use(express.json())

app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    const ms = Date.now() - start
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`)
  })
  next()
})

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'reserva-equipamentos-api' }))
app.use('/api/auth', authRoutes)
app.use('/api/equipments', equipmentRoutes)
app.use('/api/reservations', reservationRoutes)

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' })
})

app.use((error, _req, res, _next) => {
  console.error(error)

  if (error?.code === 'P2002') {
    const target = Array.isArray(error?.meta?.target)
      ? error.meta.target.join(', ')
      : String(error?.meta?.target || '')

    if (target.includes('serial')) {
      return res.status(409).json({ error: 'Já existe um equipamento cadastrado com esse patrimônio.' })
    }

    if (target.includes('email')) {
      return res.status(409).json({ error: 'Já existe um usuário cadastrado com esse e-mail.' })
    }

    return res.status(409).json({ error: 'Registro duplicado. Verifique os campos únicos.' })
  }

  return res.status(500).json({ error: 'Erro interno no servidor.' })
})

const port = process.env.PORT || 5174
app.listen(port, () => console.log(`API rodando em http://localhost:${port}`))
