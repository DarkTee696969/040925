import { prisma } from '@/lib/prisma';
import StudentTable from './components/StudentTable';
import AdmissionModal from './components/AdmissionModal';

export default async function Page() {
  const students = await prisma.student.findMany();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 p-8 font-sans">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 tracking-wide drop-shadow-lg">
            School Admission System
          </h1>
          <p className="text-yellow-700 font-semibold text-xl md:text-2xl mt-2 drop-shadow-sm">
            ระบบรับสมัครนักเรียน – University Edition
          </p>
        </div>
        <AdmissionModal />
      </header>

      {/* Main Card */}
      <main className="bg-white/80 backdrop-blur-md shadow-3xl rounded-3xl p-8 border border-blue-200">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center md:text-left">
          Student List
        </h2>
        <StudentTable students={students} />
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-700 font-medium">
        © 2025 University School Admission System – All rights reserved
      </footer>
    </div>
  );
}
