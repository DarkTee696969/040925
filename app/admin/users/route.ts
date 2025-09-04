import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const users = await prisma.user.findMany({ select: { id: true, username: true, role: true } })
  return NextResponse.json({ users })
}

export async function PUT(req: NextRequest) {
  const { id, role } = await req.json()
  await prisma.user.update({ where: { id }, data: { role } })
  return NextResponse.json({ message: 'อัปเดต role สำเร็จ' })
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ message: 'ไม่พบ id' }, { status: 400 })

  await prisma.user.delete({ where: { id } })
  return NextResponse.json({ message: 'ลบผู้ใช้สำเร็จ' })
}
