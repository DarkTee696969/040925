'use client';
import { useState } from 'react';
import EditStudentForm from './EditStudentForm';
import DeleteButton from './DeleteButton';

interface Student {
  id: number; firstName: string; lastName: string; major: string; faculty: string; email: string; phone: string;
}
interface Props { students: Student[] }

export default function StudentTable({ students }: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const editingStudent = students?.find(s => s.id === editingId);

  return (
    <div className="overflow-x-auto">
      <table className="w-full rounded-3xl shadow-2xl backdrop-blur-sm bg-white/70 border border-blue-200">
        <thead className="bg-blue-200 text-blue-900 uppercase text-lg tracking-wide drop-shadow-sm">
          <tr>
            {['ID','Name','Major','Faculty','Email','Phone','Actions'].map(h=>(
              <th key={h} className="border px-5 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map(student=>(
            <tr key={student.id} className="hover:bg-blue-50 transition-all duration-300 cursor-pointer">
              <td className="border px-4 py-2 font-semibold">{student.id}</td>
              <td className="border px-4 py-2">{student.firstName} {student.lastName}</td>
              <td className="border px-4 py-2">{student.major}</td>
              <td className="border px-4 py-2">{student.faculty}</td>
              <td className="border px-4 py-2">{student.email}</td>
              <td className="border px-4 py-2">{student.phone}</td>
              <td className="border px-4 py-2 flex gap-2">
                <button onClick={()=>setEditingId(student.id)} className="bg-yellow-400 px-3 py-1 rounded-xl text-white hover:bg-yellow-500 shadow-lg font-semibold">Edit</button>
                <DeleteButton id={student.id}/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingId && editingStudent && (
        <div className="mt-6 p-6 border rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl">
          <h2 className="font-bold text-blue-800 text-2xl mb-3">Edit Student</h2>
          <EditStudentForm student={editingStudent} onClose={()=>setEditingId(null)}/>
        </div>
      )}
    </div>
  );
}
