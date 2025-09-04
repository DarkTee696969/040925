// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

// ประกาศ type ให้ global เก็บ instance Prisma ได้
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

// กำหนด Prisma Client แบบ Singleton
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'], // แสดง query ที่ยิงไป DB (ช่วย debug ตอน dev)
  })

// ถ้าไม่ใช่ production ให้เก็บ instance ไว้ใน global
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
