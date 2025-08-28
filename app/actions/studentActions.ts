'use server';
import { prisma } from '@/lib/prisma';

export async function createStudent(data: {
  firstName: string;
  lastName: string;
  major: string;
  faculty: string;
  email: string;
  phone: string;
}) {
  return await prisma.student.create({ data });
}

export async function updateStudent(
  id: number,
  data: Partial<{
    firstName: string;
    lastName: string;
    major: string;
    faculty: string;
    email: string;
    phone: string;
  }>
) {
  return await prisma.student.update({ where: { id }, data });
}

export async function deleteStudent(id: number) {
  return await prisma.student.delete({ where: { id } });
}
