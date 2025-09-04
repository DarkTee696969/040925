import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
  const hashed = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashed,
      role: 'admin',
    },
  })
}

main().catch(console.error).finally(() => process.exit())
