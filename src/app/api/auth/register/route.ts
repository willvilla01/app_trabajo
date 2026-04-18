import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    // Verificar si existe el correo
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ error: 'El correo ya está registrado' }, { status: 400 });
    }

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password, // RECORDATORIO: HASHEAR ANTES DE SALIR A PRODUCCIÓN
        role: role === 'trabajador' ? 'TRABAJADOR' : 'EMPLEADOR',
      }
    });

    return NextResponse.json({ 
      success: true, 
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } 
    }, { status: 201 });

  } catch (error) {
    console.error('Error in /api/auth/register', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
