import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10)

  await prisma.user.upsert({
    where: { email: 'admin@unemat.br' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@unemat.br',
      passwordHash,
      role: 'admin'
    }
  })

  const equipments = [
    { name: 'Projetor Epson', type: 'Audiovisual', serial: 'LAB-001', status: 'disponível', notes: 'Projetor principal do laboratório.' },
    { name: 'Notebook Dell', type: 'Informática', serial: 'LAB-002', status: 'disponível', notes: 'Uso em aulas práticas.' },
    { name: 'Multímetro Digital', type: 'Eletrônica', serial: 'LAB-003', status: 'reservado', notes: 'Conferir bateria antes da entrega.' }
  ]

  for (const item of equipments) {
    await prisma.equipment.upsert({
      where: { serial: item.serial },
      update: item,
      create: item
    })
  }
}

main()
  .then(async () => {
    console.log('Seed concluído. Login de teste: admin@unemat.br / 123456')
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
