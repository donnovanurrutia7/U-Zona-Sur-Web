'use client';

import { useState, FormEvent } from 'react';
import { Sede, Programa } from '@/types/strapi';

interface InscripcionFormProps {
  sedes: Sede[];
  programas: Programa[];
}

export default function InscripcionForm({ sedes, programas }: InscripcionFormProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nombreJugador: '',
    fechaNacimiento: '',
    nombreApoderado: '',
    telefono: '',
    correo: '',
    sede: '',
    programa: '',
    solicitaClasePrueba: false,
    aceptaPrivacidad: false,
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const sedeSeleccionada = sedes.find(
      (s) => (s.documentId || String(s.id)) === formData.sede
    );
    const programaSeleccionado = programas.find(
      (p) => (p.documentId || String(p.id)) === formData.programa
    );

    const payload = {
      ...formData,
      sedeNombre: sedeSeleccionada?.nombre || formData.sede,
      programaNombre:
        programaSeleccionado?.etiquetaNumero?.split('/')[1]?.trim() ||
        programaSeleccionado?.titulo ||
        formData.programa,
    };

    try {
      const res = await fetch('/api/inscripcion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'No se pudo enviar la solicitud. Intenta nuevamente.');
      } else {
        alert(
          '¡Inscripción realizada con éxito! Nuestro equipo se pondrá en contacto contigo pronto.'
        );
        setFormData({
          nombreJugador: '',
          fechaNacimiento: '',
          nombreApoderado: '',
          telefono: '',
          correo: '',
          sede: '',
          programa: '',
          solicitaClasePrueba: false,
          aceptaPrivacidad: false,
        });
      }
    } catch {
      alert('Error de conexión. Verifica tu internet e intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="inscripcion" className="bg-white py-[75px] min-[651px]:py-[105px]">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[0.9fr_1.1fr] gap-[35px] min-[901px]:gap-[70px] items-start">
          {/* Columna izquierda */}
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              06 / DA EL PRIMER PASO
            </div>
            <h2 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[22px] text-navy">
              TU HISTORIA
              <br />
              <span className="text-red">CON LA U</span>
              <br />
              EMPIEZA AQUÍ.
            </h2>
            <p className="text-[#5e6a7e] leading-[1.85] text-[15px] max-w-[650px]">
              Agenda una clase de prueba o solicita tu inscripción. Cuéntanos sobre el jugador y te
              ayudaremos a encontrar su programa.
            </p>
            <ol className="p-0 list-none my-[35px]">
              <li className="flex gap-[15px] my-[20px] text-[13px] text-[#596579]">
                <b className="text-red">01</b> Completa tus datos.
              </li>
              <li className="flex gap-[15px] my-[20px] text-[13px] text-[#596579]">
                <b className="text-red">02</b> Recibe orientación de nuestro equipo.
              </li>
              <li className="flex gap-[15px] my-[20px] text-[13px] text-[#596579]">
                <b className="text-red">03</b> Conoce tu sede y empieza a entrenar.
              </li>
            </ol>
            <p className="font-extrabold text-[13px] m-0">¿Prefieres conversar?</p>
            <a
              href="https://wa.me/56994320808?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20las%20Escuelas%20Oficiales%20Universidad%20de%20Chile%20Zona%20Sur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-[19px] text-navy text-[12px] font-black border-b border-red pb-[5px] hover:text-red transition-colors"
            >
              CONTÁCTANOS POR WHATSAPP ↗
            </a>
          </div>

          {/* Tarjeta formulario derecha */}
          <div className="bg-surface rounded-[12px] p-[23px] min-[651px]:p-[35px]">
            <h3 className="text-[24px] font-extrabold m-0 mb-[8px] text-navy">
              ¡Nos vemos en la cancha!
            </h3>
            <p className="text-[12px] text-[#7b8596] m-0 mb-[25px]">
              Completa el formulario y nuestro equipo podrá orientarte.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 min-[651px]:grid-cols-2 gap-[16px]">
                <div className="flex flex-col gap-[7px] min-[651px]:col-span-2">
                  <label htmlFor="player" className="text-[10px] font-black text-[#536078]">
                    NOMBRE DEL JUGADOR *
                  </label>
                  <input
                    id="player"
                    required
                    value={formData.nombreJugador}
                    onChange={(e) => setFormData({ ...formData, nombreJugador: e.target.value })}
                    placeholder="Nombre y apellido"
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="birth" className="text-[10px] font-black text-[#536078]">
                    FECHA DE NACIMIENTO *
                  </label>
                  <input
                    id="birth"
                    required
                    type="date"
                    min="1940-01-01"
                    max={new Date().toISOString().split('T')[0]}
                    value={formData.fechaNacimiento}
                    onChange={(e) =>
                      setFormData({ ...formData, fechaNacimiento: e.target.value })
                    }
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="guardian" className="text-[10px] font-black text-[#536078]">
                    NOMBRE DEL APODERADO
                  </label>
                  <input
                    id="guardian"
                    value={formData.nombreApoderado}
                    onChange={(e) =>
                      setFormData({ ...formData, nombreApoderado: e.target.value })
                    }
                    placeholder="Nombre y apellido"
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="phone" className="text-[10px] font-black text-[#536078]">
                    TELÉFONO DE CONTACTO *
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+56 9 1234 5678"
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="email" className="text-[10px] font-black text-[#536078]">
                    CORREO ELECTRÓNICO *
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    placeholder="tu@correo.cl"
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="venue" className="text-[10px] font-black text-[#536078]">
                    SEDE DE INTERÉS *
                  </label>
                  <select
                    id="venue"
                    required
                    value={formData.sede}
                    onChange={(e) => setFormData({ ...formData, sede: e.target.value })}
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  >
                    <option value="">Selecciona una sede</option>
                    {sedes.map((s) => (
                      <option key={s.documentId || s.id} value={s.documentId || String(s.id)}>
                        {s.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="program" className="text-[10px] font-black text-[#536078]">
                    PROGRAMA DE INTERÉS *
                  </label>
                  <select
                    id="program"
                    required
                    value={formData.programa}
                    onChange={(e) => setFormData({ ...formData, programa: e.target.value })}
                    className="border border-[#dce2ec] rounded-[6px] p-[13px] bg-white outline-none text-ink min-w-0 focus:border-navy"
                  >
                    <option value="">Selecciona un programa</option>
                    {programas.map((pr) => (
                      <option key={pr.documentId || pr.id} value={pr.documentId || String(pr.id)}>
                        {pr.etiquetaNumero?.split('/')[1]?.trim() || pr.titulo}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-[10px] my-[18px]">
                <label className="flex gap-[10px] items-start text-[11px] font-semibold text-navy leading-[1.5] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.solicitaClasePrueba}
                    onChange={(e) =>
                      setFormData({ ...formData, solicitaClasePrueba: e.target.checked })
                    }
                    className="mt-[2px]"
                  />
                  <span>Solicitar clase de prueba antes de confirmar matrícula.</span>
                </label>

                <label className="flex gap-[10px] items-start text-[10px] text-[#69758a] leading-[1.5] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.aceptaPrivacidad}
                    onChange={(e) =>
                      setFormData({ ...formData, aceptaPrivacidad: e.target.checked })
                    }
                    className="mt-[2px]"
                  />
                  <span>
                    Autorizo el contacto para gestionar esta solicitud y acepto la política de
                    privacidad. *
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] bg-red text-white hover:bg-red-hover hover:-translate-y-[2px] disabled:opacity-60 transition-all duration-200 cursor-pointer border-0"
              >
                {loading ? 'ENVIANDO INSCRIPCIÓN...' : 'INSCRIBIRSE ↗'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}