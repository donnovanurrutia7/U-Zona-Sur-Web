import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nombreJugador,
      anioNacimiento,
      nombreApoderado,
      telefono,
      correo,
      sede,
      programa,
      aceptaPrivacidad,
    } = body;

    if (!nombreJugador || !anioNacimiento || !telefono || !correo || !aceptaPrivacidad) {
      return NextResponse.json(
        { error: 'Por favor completa todos los campos obligatorios y acepta la política de privacidad.' },
        { status: 400 }
      );
    }

    const payload: Record<string, unknown> = {
      nombreJugador: String(nombreJugador).trim(),
      anioNacimiento: Number(anioNacimiento),
      nombreApoderado: nombreApoderado ? String(nombreApoderado).trim() : '',
      telefono: String(telefono).trim(),
      correo: String(correo).trim(),
      aceptaPrivacidad: Boolean(aceptaPrivacidad),
      estado: 'Nuevo',
    };

    // Solo enviamos relación si corresponde a un registro real de Strapi (no fallback)
    if (sede && !String(sede).startsWith('fallback-')) {
      payload.sede = sede;
    }
    if (programa && !String(programa).startsWith('fallback-')) {
      payload.programa = programa;
    }

    const strapiRes = await fetch(`${STRAPI_URL}/api/inscripciones`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: payload }),
    });

    if (!strapiRes.ok) {
      const errorData = await strapiRes.json().catch(() => null);
      console.error('Error Strapi al crear inscripción:', errorData);
      return NextResponse.json(
        { error: 'No se pudo registrar la solicitud en este momento. Intenta nuevamente.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error('Error en /api/inscripcion:', error);
    return NextResponse.json(
      { error: 'Error interno al procesar la solicitud.' },
      { status: 500 }
    );
  }
}