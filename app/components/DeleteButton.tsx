'use client';
import { deleteStudent } from '@/app/actions/studentActions';

interface Props { id: number }

export default function DeleteButton({ id }: Props) {
  const handleDelete = async () => {
    if (!confirm('Are you sure to delete this student?')) return;
    await deleteStudent(id);
    alert('Student deleted!');
    location.reload();
  };

  return (
    <button onClick={handleDelete} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
      Delete
    </button>
  );
}
