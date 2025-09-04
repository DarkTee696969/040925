// /middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

// JWT ของเราแบบชัดเจน
interface MyJWT {
  id: string
  username: string
  role: 'admin' | 'user'
  iat?: number
  exp?: number
}

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET }) as MyJWT | null
  const { pathname } = req.nextUrl

  // หน้า root → ไป login
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // หน้า /profile ต้องล็อกอิน
  if (pathname.startsWith('/profile')) {
    if (!token) return NextResponse.redirect(new URL('/login', req.url))
  }

  // หน้า /admin ต้องล็อกอิน + admin
  if (pathname.startsWith('/admin')) {
    if (!token) return NextResponse.redirect(new URL('/login', req.url))
    if (token.role !== 'admin') return NextResponse.redirect(new URL('/unauthorized', req.url))
  }

  // หน้า login ถ้าล็อกอินแล้ว → redirect ตาม role
  if (pathname === '/login' && token) {
    if (token.role === 'admin') return NextResponse.redirect(new URL('/admin', req.url))
    return NextResponse.redirect(new URL('/profile', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/login', '/profile/:path*', '/admin/:path*'],
}
