import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Obtener todos los trabajos (para el catálogo / dashboard)
export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        empleador: { select: { name: true, email: true } },
        _count: { select: { propuestas: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, jobs }, { status: 200 });
  } catch (error) {
    console.error('Error fetching jobs', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

// Crear un nuevo trabajo (Empleador)
export async function POST(request: Request) {
  try {
    const { title, description, category, budget, empleadorId } = await request.json();

    if (!title || !description || !category || !empleadorId) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    const newJob = await prisma.job.create({
      data: {
        title,
        description,
        category,
        budget: budget ? parseFloat(budget) : null,
        empleadorId
      }
    });

    return NextResponse.json({ success: true, job: newJob }, { status: 201 });
  } catch (error) {
    console.error('Error creating job', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
