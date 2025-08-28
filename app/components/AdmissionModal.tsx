'use client';
import { useState } from 'react';
import { createStudent } from '@/app/actions/studentActions';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdmissionModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', major: '', faculty: '', email: '', phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createStudent(form);
    alert('Student added!');
    setOpen(false);
    location.reload();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-gradient-to-r from-blue-600 to-yellow-400 text-white px-6 py-3 rounded-2xl shadow-2xl hover:scale-105 transform transition-all duration-300 font-bold text-lg"
      >
        Add Student
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Modal */}
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
            >
              <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 w-96 shadow-2xl border border-blue-200">
                <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">Add New Student</h2>
                <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                  {['firstName','lastName','major','faculty','email','phone'].map((f) => (
                    <input
                      key={f}
                      name={f}
                      value={(form as any)[f]}
                      onChange={handleChange}
                      placeholder={f.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())}
                      className="border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 placeholder-gray-400 text-gray-800"
                    />
                  ))}
                  <div className="flex justify-end gap-3 mt-4">
                    <button type="button" onClick={() => setOpen(false)} className="px-5 py-2 rounded-xl border hover:bg-gray-100 font-semibold">Cancel</button>
                    <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold shadow-lg hover:scale-105 transform transition">Add</button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
