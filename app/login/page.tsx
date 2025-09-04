'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await signIn('credentials', { username, password, redirect: false })

    if (res?.ok) {
      const sessionRes = await fetch('/api/auth/session')
      const sessionData = await sessionRes.json()

      if (sessionData.user?.role === 'admin') router.push('/admin')
      else router.push('/profile')
    } else {
      setError('เข้าสู่ระบบไม่สำเร็จ')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="max-w-sm w-full bg-yellow-100 p-6 rounded-xl shadow-lg border border-blue-300">
        <h1 className="text-2xl font-bold mb-4 text-blue-800 text-center">เข้าสู่ระบบ</h1>
        <form onSubmit={onLogin} className="flex flex-col gap-2">
          <input
            className="w-full border border-blue-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            className="w-full border border-blue-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-yellow-100 font-semibold px-4 py-2 rounded transition-colors">
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  )
}
