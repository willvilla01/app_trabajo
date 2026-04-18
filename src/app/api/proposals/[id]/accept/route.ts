import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Lógica de Acuerdo: Aceptar una Propuesta
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const proposalId = params.id;

    // Buscar propuesta para saber a qué trabajo pertenece
    const proposal = await prisma.proposal.findUnique({
      where: { id: proposalId }
    });

    if (!proposal) {
      return NextResponse.json({ error: 'Propuesta no encontrada' }, { status: 404 });
    }

    // Transacción: Aceptar propuesta, rechazar las demás, y cambiar estado del Trabajo
    await prisma.$transaction([
      // 1. Aceptar la propuesta seleccionada
      prisma.proposal.update({
        where: { id: proposalId },
        data: { status: 'ACCEPTED' }
      }),
      // 2. Marcar las otras propuestas como rechazadas
      prisma.proposal.updateMany({
        where: { jobId: proposal.jobId, id: { not: proposalId } },
        data: { status: 'REJECTED' }
      }),
      // 3. Cambiar el estado del trabajo a ASIGNADO
      prisma.job.update({
        where: { id: proposal.jobId },
        data: { status: 'ASSIGNED' }
      })
    ]);

    return NextResponse.json({ success: true, message: 'Propuesta aceptada, trabajo asignado.' }, { status: 200 });
  } catch (error) {
    console.error('Error accepting proposal', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
