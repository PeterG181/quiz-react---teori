import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  const expenses = await prisma.expense.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
  return NextResponse.json(expenses);
}

export async function POST(request: Request) {
  const data = await request.json();
  const { nama, kuantitas, jumlah } = data;

  const newExpense = await prisma.expense.create({
    data: {
      nama,
      kuantitas: parseInt(kuantitas, 10),
      jumlah: parseInt(jumlah, 10),
    },
  });
  return NextResponse.json(newExpense, { status: 201 });
}