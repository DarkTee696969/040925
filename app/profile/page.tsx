'use client'
import { useState } from 'react'

export default function ProfilePage() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    try {
      const res = await fetch('/api/profile/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = await res.json()
      setMessage(data.message)
      if (res.ok) {
        setCurrentPassword('')
        setNewPassword('')
      }
    } catch {
      setMessage('เกิดข้อผิดพลาด')
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-start justify-center pt-10 px-4">
      <div className="w-full max-w-sm space-y-5">
        <h1 className="text-2xl font-bold text-blue-800 text-center">โปรไฟล์ของฉัน</h1>

        {/* ข้อมูลผู้ใช้ */}
        <div className="bg-yellow-100 border border-blue-300 rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold text-blue-800 mb-2">ข้อมูลผู้ใช้</h2>
          <p className="text-blue-800">Username: <span className="font-medium">user123</span></p>
          <p className="text-blue-800">Role: <span className="font-medium">user</span></p>
        </div>

        {/* เปลี่ยนรหัสผ่าน */}
        <div className="bg-yellow-100 border border-blue-300 rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold text-blue-800 mb-3">เปลี่ยนรหัสผ่าน</h2>
          {message && <p className="text-red-600 mb-3">{message}</p>}
          <form onSubmit={handleChangePassword} className="flex flex-col gap-2">
            <input
              type="password"
              placeholder="รหัสผ่านปัจจุบัน"
              value={currentPassword}
              onChange={e => setCurrentPassword(e.target.value)}
              className="w-full border border-blue-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="password"
              placeholder="รหัสผ่านใหม่"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="w-full border border-blue-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <button className="self-start bg-blue-500 hover:bg-blue-600 text-yellow-100 font-semibold px-4 py-2 rounded transition-colors">
              เปลี่ยนรหัสผ่าน
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
