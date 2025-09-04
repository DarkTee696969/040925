import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()
  if (!username || !password) {
    return NextResponse.json({ error: 'กรอกข้อมูลไม่ครบ' }, { status: 400 })
  }

  const exist = await prisma.user.findUnique({ where: { username } })
  if (exist) {
    return NextResponse.json({ error: 'Username มีคนใช้แล้ว' }, { status: 400 })
  }

  const hashed = await bcrypt.hash(password, 10)
  await prisma.user.create({ data: { username, password: hashed, role: 'user' } })

  return NextResponse.json({ success: true })
}
