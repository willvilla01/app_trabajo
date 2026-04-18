import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Crear una propuesta (Trabajador)
export async function POST(request: Request) {
  try {
    const { message, proposedPrice, jobId, trabajadorId } = await request.json();

    if (!message || !proposedPrice || !jobId || !trabajadorId) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    // Verificar que el trabajador no haya enviado ya una propuesta
    const existing = await prisma.proposal.findFirst({
      where: { jobId, trabajadorId }
    });

    if (existing) {
      return NextResponse.json({ error: 'Ya enviaste una propuesta para este trabajo' }, { status: 400 });
    }

    const newProposal = await prisma.proposal.create({
      data: {
        message,
        proposedPrice: parseFloat(proposedPrice),
        jobId,
        trabajadorId
      }
    });

    return NextResponse.json({ success: true, proposal: newProposal }, { status: 201 });
  } catch (error) {
    console.error('Error creating proposal', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
