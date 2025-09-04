// /app/api/login/route.ts
import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import type { NextAuthOptions, Session } from 'next-auth'
import type { JWT } from 'next-auth/jwt'

// กำหนด type ของ user ที่เราต้องการเก็บใน JWT / session
type UserWithRole = {
  id: string
  username: string
  role: string
}

// ปรับ type ของ JWT ให้รวม role ด้วย
interface MyJWT extends JWT {
  id: string
  username: string
  role: string
}

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null
        const user = await prisma.user.findUnique({
          where: { username: credentials.username },
        })
        if (!user) return null
        const ok = await bcrypt.compare(credentials.password, user.password)
        if (!ok) return null
        return { id: user.id, username: user.username, role: user.role } as UserWithRole
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }): Promise<MyJWT> {
      // เพิ่มข้อมูล user ลงใน token
      if (user) token = { ...token, ...user }
      return token as MyJWT
    },
    async session({ session, token }): Promise<Session & { user: UserWithRole }> {
      // session.user จะมี id, username, role
      session.user = {
        id: (token as MyJWT).id,
        username: (token as MyJWT).username,
        role: (token as MyJWT).role,
      }
      return session as Session & { user: UserWithRole }
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
