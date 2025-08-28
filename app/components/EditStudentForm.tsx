'use client';
import { useState } from 'react';
import { updateStudent } from '@/app/actions/studentActions';

interface Props {
  student: {
    id: number;
    firstName: string;
    lastName: string;
    major: string;
    faculty: string;
    email: string;
    phone: string;
  };
  onClose: () => void;
}

export default function EditStudentForm({ student, onClose }: Props) {
  const [form, setForm] = useState({ ...student });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateStudent(student.id, form);
    alert('Student updated!');
    onClose();
    location.reload();
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <input name="firstName" value={form.firstName} onChange={handleChange} className="border p-2 rounded" placeholder="First Name"/>
      <input name="lastName" value={form.lastName} onChange={handleChange} className="border p-2 rounded" placeholder="Last Name"/>
      <input name="major" value={form.major} onChange={handleChange} className="border p-2 rounded" placeholder="Major"/>
      <input name="faculty" value={form.faculty} onChange={handleChange} className="border p-2 rounded" placeholder="Faculty"/>
      <input name="email" value={form.email} onChange={handleChange} className="border p-2 rounded" placeholder="Email"/>
      <input name="phone" value={form.phone} onChange={handleChange} className="border p-2 rounded" placeholder="Phone"/>
      <div className="flex justify-end gap-2 mt-2">
        <button type="button" onClick={onClose} className="px-4 py-1 rounded border hover:bg-gray-100">Cancel</button>
        <button type="submit" className="px-4 py-1 rounded bg-yellow-400 text-white hover:bg-yellow-500">Save</button>
      </div>
    </form>
  );
}
