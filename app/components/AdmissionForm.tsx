'use client';
import { useState } from 'react';
import { createStudent } from '@/app/actions/studentActions';

export default function AdmissionForm() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    major: '',
    faculty: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createStudent(form);
    alert('Student created!');
    location.reload(); // รีโหลดเพื่อแสดงข้อมูลใหม่
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-2 border p-4 rounded bg-gray-50">
      <h2 className="font-bold mb-2">Add New Student</h2>
      <div className="flex flex-col gap-2">
        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="border p-1 rounded"/>
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className="border p-1 rounded"/>
        <input name="major" value={form.major} onChange={handleChange} placeholder="Major" className="border p-1 rounded"/>
        <input name="faculty" value={form.faculty} onChange={handleChange} placeholder="Faculty" className="border p-1 rounded"/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-1 rounded"/>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border p-1 rounded"/>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-1 rounded mt-2">Add Student</button>
    </form>
  );
}
