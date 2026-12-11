'use client';

import { useState } from 'react';
import { Sede } from '@/types/strapi';

interface SedesProps {
  sedes: Sede[];
}

export default function Sedes({ sedes }: SedesProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const p = sedes[selectedIndex] || sedes[0];

  if (!p) return null;

  const queryText = p.googleMapsQuery || `${p.direccion || ''}, ${p.nombre}, Chile`;
  const encodedQuery = encodeURIComponent(queryText);
  const cleanPhone = (p.telefono || '994320808').replace(/\D/g, '');
  const formattedPhone =
    cleanPhone.length === 9
      ? `+56 ${cleanPhone[0]} ${cleanPhone.slice(1, 5)} ${cleanPhone.slice(5)}`
      : `+56 ${cleanPhone}`;

  const whatsappNumber = cleanPhone.startsWith('56') ? cleanPhone : `56${cleanPhone}`;
  const whatsappText = encodeURIComponent(
    `¡Hola! Quisiera consultar horarios e inscripción para la Sede ${p.nombre}${
      p.recinto ? ` (${p.recinto})` : ''
    }.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <section id="sedes" className="py-[75px] min-[651px]:py-[105px] bg-white">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="block min-[651px]:flex justify-between items-end mb-[42px] gap-[30px]">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              03 / NUESTRAS SEDES
            </div>
            <h2 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 text-navy">
              TU PRÓXIMA CANCHA
              <br />
              <span className="text-red">ESTÁ MÁS CERCA.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-left min-[651px]:text-right text-[#647084] leading-[1.7] text-[13px] mt-[15px] min-[651px]:mt-0">
            Puntos de encuentro en la Zona Sur. Una misma pasión por la U.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[901px]:grid-cols-[0.85fr_1.75fr] gap-[26px]">
          {/* Pestañas de sedes */}
          <div className="grid grid-cols-2 min-[651px]:grid-cols-3 min-[901px]:flex min-[901px]:flex-col gap-[8px]">
            {sedes.map((sede, i) => {
              const isActive = i === selectedIndex;
              return (
                <button
                  key={sede.documentId || sede.id}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  className={`border-0 text-left p-[15px] min-[901px]:py-[19px] min-[901px]:px-[22px] rounded-[8px] font-extrabold cursor-pointer border-l-4 transition-colors ${
                    isActive
                      ? 'bg-[#edf3fc] text-navy border-l-red'
                      : 'bg-white text-[#596579] border-l-transparent hover:bg-surface'
                  }`}
                >
                  {sede.nombre}
                </button>
              );
            })}
          </div>

          {/* Tarjeta + Mapa */}
          <div className="border-[8px] border-[#f0f2f5] rounded-[16px] overflow-hidden grid grid-cols-1 min-[651px]:grid-cols-[1.1fr_1fr] min-h-[365px]">
            <div className="bg-[#c5d0e1] min-h-[240px] min-[651px]:min-h-[365px]">
              <iframe
                title={`Mapa de ubicación ${p.nombre}`}
                loading="lazy"
                src={`https://www.google.com/maps?q=${encodedQuery}&output=embed`}
                className="w-full h-full min-h-[240px] min-[651px]:min-h-[365px] border-0 block saturate-[0.7]"
              />
            </div>

            <div className="p-[27px] min-[651px]:py-[42px] min-[651px]:px-[34px] flex flex-col justify-center">
              <h3 className="text-[29px] font-extrabold m-0 mb-[8px] text-navy">{p.nombre}</h3>
              <div className="text-[11px] text-red font-black uppercase mb-[25px]">
                {p.tipoFormacion || 'FORMACIÓN DEPORTIVA'}
              </div>

              <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                <b className="text-navy">⌖</b>
                <span>
                  {p.direccion}
                  {p.recinto && (
                    <>
                      <br />
                      <small>{p.recinto}</small>
                    </>
                  )}
                </span>
              </p>

              <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                <b className="text-navy">◷</b>
                <span>
                  {p.diasEntrenamiento}
                  {p.horariosDetalle && (
                    <>
                      <br />
                      <small className="whitespace-pre-line">{p.horariosDetalle}</small>
                    </>
                  )}
                </span>
              </p>

              <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                <b className="text-navy">☎</b>
                <span>
                  <a href={`tel:+56${cleanPhone}`} className="hover:underline">
                    {formattedPhone}
                  </a>
                </span>
              </p>

              <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                <b className="text-navy">✉</b>
                <span>
                  <a
                    href={`mailto:${p.correo || 'jefetecnicoescuelasudechile@gmail.com'}`}
                    className="hover:underline break-all"
                  >
                    {p.correo || 'jefetecnicoescuelasudechile@gmail.com'}
                  </a>
                </span>
              </p>

              {p.edades && (
                <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                  <b className="text-navy">◎</b>
                  <span>Edades: {p.edades}</span>
                </p>
              )}

              {p.director && (
                <p className="flex gap-[12px] m-0 mb-[17px] text-[#526078] text-[13px] leading-[1.6]">
                  <b className="text-navy">◉</b>
                  <span>Director: {p.director}</span>
                </p>
              )}

              <div className="mt-[14px] flex flex-col gap-[10px]">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={whatsappUrl}
                  className="w-full inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] bg-[#25D366] text-white hover:brightness-95 transition-all duration-200"
                >
                  CONSULTAR SEDE POR WHATSAPP ↗
                </a>

                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodedQuery}`}
                  className="w-full inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] border border-navy text-navy bg-white hover:bg-navy hover:text-white transition-all duration-200"
                >
                  VER UBICACIÓN ↗
                </a>
              </div>

              {p.notaAclaratoria && (
                <div className="text-[11px] text-[#929aaa] mt-[18px]">{p.notaAclaratoria}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}