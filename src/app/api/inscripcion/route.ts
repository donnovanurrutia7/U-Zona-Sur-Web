import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const STRAPI_URL =
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  'http://localhost:1337';
const DESTINO_CORREO = 'jefetecnicoescuelasudechile@gmail.com';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nombreJugador,
      fechaNacimiento,
      nombreApoderado,
      telefono,
      correo,
      sede,
      programa,
      sedeNombre,
      programaNombre,
      solicitaClasePrueba,
      aceptaPrivacidad,
    } = body;

    if (!nombreJugador || !fechaNacimiento || !telefono || !correo || !aceptaPrivacidad) {
      return NextResponse.json(
        { error: 'Por favor completa todos los campos obligatorios y acepta la política de privacidad.' },
        { status: 400 }
      );
    }

    const fechaNacimientoLimpia = String(fechaNacimiento).trim();
    // Fecha actual de inscripción en formato YYYY-MM-DD (zona horaria Chile)
    const fechaInscripcion = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Santiago',
    }).format(new Date());

    const payload: Record<string, unknown> = {
      nombreJugador: String(nombreJugador).trim(),
      fechaNacimiento: fechaNacimientoLimpia,
      fechaInscripcion,
      nombreApoderado: nombreApoderado ? String(nombreApoderado).trim() : '',
      telefono: String(telefono).trim(),
      correo: String(correo).trim(),
      solicitaClasePrueba: Boolean(solicitaClasePrueba),
      aceptaPrivacidad: Boolean(aceptaPrivacidad),
      estado: 'Nuevo',
    };

    if (sede && !String(sede).startsWith('fallback-')) {
      payload.sedeInteres = sede;
    }
    if (programa && !String(programa).startsWith('fallback-')) {
      payload.programaInteres = programa;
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
      console.error('Error Strapi al crear inscripción:', JSON.stringify(errorData));
      return NextResponse.json(
        {
          error:
            errorData?.error?.message ||
            'No se pudo registrar la solicitud en este momento. Intenta nuevamente.',
        },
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
          subject: `Nueva inscripción: ${String(nombreJugador).trim()}`,
          html: `
            <h2>Nueva solicitud desde escuelasudechilezonasur.cl</h2>
            <ul>
              <li><strong>Fecha de inscripción:</strong> ${fechaInscripcion}</li>
              <li><strong>Nombre del jugador(a):</strong> ${String(nombreJugador).trim()}</li>
              <li><strong>Fecha de nacimiento:</strong> ${fechaNacimientoLimpia}</li>
              <li><strong>Nombre del apoderado(a):</strong> ${nombreApoderado || 'No aplica / Adulto'}</li>
              <li><strong>Teléfono de contacto:</strong> ${String(telefono).trim()}</li>
              <li><strong>Correo electrónico:</strong> ${String(correo).trim()}</li>
              <li><strong>Sede de interés:</strong> ${sedeNombre || sede || 'No especificada'}</li>
              <li><strong>Programa de interés:</strong> ${programaNombre || programa || 'No especificado'}</li>
              <li><strong>¿Solicita clase de prueba?:</strong> ${solicitaClasePrueba ? 'Sí' : 'No'}</li>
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