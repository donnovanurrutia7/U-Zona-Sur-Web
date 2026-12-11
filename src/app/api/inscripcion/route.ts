import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const DESTINO_CORREO = 'cric33.beeger@gmail.com';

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
      sedeNombre,
      programaNombre,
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

    if (sede && !String(sede).startsWith('fallback-')) {
      payload.sede = sede;
    }
    if (programa && !String(programa).startsWith('fallback-')) {
      payload.programa = programa;
    }

    const strapiRes = await fetch(`${STRAPI_URL}/api/inscripcions`, {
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

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails
        .send({
          from: 'Escuelas U. de Chile Zona Sur <inscripciones@escuelasudechilezonasur.cl>',
          to: [DESTINO_CORREO],
          replyTo: String(correo).trim(),
          subject: `Nueva solicitud de inscripción: ${String(nombreJugador).trim()}`,
          html: `
            <h2>Nueva solicitud desde escuelasudechilezonasur.cl</h2>
            <ul>
              <li><strong>Nombre del jugador(a):</strong> ${String(nombreJugador).trim()}</li>
              <li><strong>Año de nacimiento:</strong> ${anioNacimiento}</li>
              <li><strong>Nombre del apoderado(a):</strong> ${nombreApoderado || 'No aplica / Adulto'}</li>
              <li><strong>Teléfono de contacto:</strong> ${String(telefono).trim()}</li>
              <li><strong>Correo electrónico:</strong> ${String(correo).trim()}</li>
              <li><strong>Sede de interés:</strong> ${sedeNombre || sede || 'No especificada'}</li>
              <li><strong>Programa de interés:</strong> ${programaNombre || programa || 'No especificado'}</li>
            </ul>
          `,
        })
        .catch((err) => console.error('Error enviando correo con Resend:', err));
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