import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

function getIdFromRequest(request: Request) {
  const url = new URL(request.url);
  const pathSegments = url.pathname.split('/');
  return pathSegments[pathSegments.length - 1];
}

export async function GET(
  request: Request,
  context: { params: { id: string } }
) {
  const id = getIdFromRequest(request);

  const expense = await prisma.expense.findUnique({
    where: { id: id },
  });

  if (!expense) {
    return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  }
  return NextResponse.json(expense);
}

export async function PUT(
  request: Request,
  context: { params: { id: string } }
) {
  const id = getIdFromRequest(request);
  const data = await request.json();
  const { nama, kuantitas, jumlah } = data;

  const updatedExpense = await prisma.expense.update({
    where: { id: id },
    data: {
      nama,
      kuantitas: parseInt(kuantitas, 10),
      jumlah: parseInt(jumlah, 10),
    },
  });
  return NextResponse.json(updatedExpense);
}

export async function DELETE(
  request: Request,
  context: { params: { id: string } }
) {
  const id = getIdFromRequest(request);

  await prisma.expense.delete({
    where: { id: id },
  });
  return NextResponse.json({ message: 'Deleted' }, { status: 200 });
}