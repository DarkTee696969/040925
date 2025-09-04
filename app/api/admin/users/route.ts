// /app/api/admin/users/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getToken } from 'next-auth/jwt'

const SECRET = process.env.NEXTAUTH_SECRET

interface MyJWT {
  id: string
  username: string
  role: string
  [key: string]: any
}

export async function GET(req: NextRequest) {
  const token = (await getToken({ req, secret: SECRET })) as MyJWT | null
  if (!token || token.role !== 'admin') {
    return NextResponse.json({ error: 'ไม่อนุญาต' }, { status: 403 })
  }

  const users = await prisma.user.findMany({
    select: { id: true, username: true, role: true },
  })

  return NextResponse.json({ users })
}

export async function PUT(req: NextRequest) {
  const token = (await getToken({ req, secret: SECRET })) as MyJWT | null
  if (!token || token.role !== 'admin') {
    return NextResponse.json({ error: 'ไม่อนุญาต' }, { status: 403 })
  }

  const { id, role } = await req.json()
  if (!id || !role) return NextResponse.json({ error: 'ข้อมูลไม่ครบ' }, { status: 400 })

  await prisma.user.update({ where: { id }, data: { role } })
  return NextResponse.json({ message: 'เปลี่ยน role สำเร็จ' })
}

export async function DELETE(req: NextRequest) {
  const token = (await getToken({ req, secret: SECRET })) as MyJWT | null
  if (!token || token.role !== 'admin') {
    return NextResponse.json({ error: 'ไม่อนุญาต' }, { status: 403 })
  }

  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ไม่พบ id' }, { status: 400 })

  await prisma.user.delete({ where: { id } })
  return NextResponse.json({ message: 'ลบผู้ใช้สำเร็จ' })
}
