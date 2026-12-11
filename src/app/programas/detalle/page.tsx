'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { Programa } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_PROGRAMAS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function ProgramaDetalleContenido() {
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  const [programas, setProgramas] = useState<Programa[]>(DEFAULT_PROGRAMAS);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!strapiUrl) {
      setCargando(false);
      return;
    }

    fetch(`${strapiUrl}/api/programas?populate=*&sort=orden:asc`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setProgramas(json.data);
        }
      })
      .catch(() => {})
      .finally(() => setCargando(false));
  }, []);

  const programa = programas.find(
    (p) => p.slug === slug || p.documentId === slug || String(p.id) === slug
  );

  const whatsappText = encodeURIComponent(
    `¡Hola! Me gustaría consultar e inscribirme en el programa ${programa?.etiquetaNumero || programa?.titulo || ''} en Centro Deportivo Linderos Park.`
  );
  const whatsappUrl = `https://wa.me/56994320808?text=${whatsappText}`;

  const otrosProgramas = programas.filter(
    (p) => (p.documentId || p.id) !== (programa?.documentId || programa?.id)
  );

  return (
    <>
      <Navbar config={DEFAULT_GLOBAL_CONFIG} />
      <main className="bg-white min-h-[75vh]">
        {cargando ? (
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto py-[80px] text-navy font-bold">
            Cargando información del programa...
          </div>
        ) : !programa ? (
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto py-[80px]">
            <h1 className="font-display text-[42px] uppercase text-navy mb-[16px]">
              PROGRAMA NO ENCONTRADO
            </h1>
            <Link
              href="/#programas"
              className="inline-block text-red font-extrabold text-[13px] uppercase"
            >
              ← VOLVER A PROGRAMAS DE FORMACIÓN
            </Link>
          </div>
        ) : (
          <section className="py-[56px] min-[651px]:py-[84px]">
            <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
              <Link
                href="/#programas"
                className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-navy hover:text-red transition-colors mb-[26px]"
              >
                ← VOLVER A PROGRAMAS DE FORMACIÓN
              </Link>

              <div className="grid grid-cols-1 min-[901px]:grid-cols-12 gap-[38px] items-start">
                <div className="min-[901px]:col-span-7">
                  <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[12px]">
                    {programa.etiquetaNumero || 'PROGRAMA DEPORTIVO'}
                  </div>
                  <h1 className="font-display uppercase leading-[0.94] tracking-[0.3px] text-[clamp(38px,5vw,64px)] text-navy m-0 mb-[22px] whitespace-pre-line">
                    {programa.titulo}
                  </h1>

                  <div className="rounded-[12px] overflow-hidden bg-navy mb-[28px] shadow-sm">
                    <img
                      src={getStrapiMediaUrl(
                        programa.imagen,
                        'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1100&q=80'
                      )}
                      alt={programa.titulo}
                      className="w-full max-h-[430px] object-cover block"
                    />
                  </div>

                  {programa.descripcion && (
                    <p className="text-navy font-bold text-[18px] leading-[1.7] border-l-4 border-red pl-[18px] mb-[24px]">
                      {programa.descripcion}
                    </p>
                  )}

                  {programa.caracteristicas && (
                    <div className="space-y-[14px] text-[#4a5568] text-[15.5px] leading-[1.85] whitespace-pre-line">
                      {programa.caracteristicas}
                    </div>
                  )}
                </div>

                <aside className="min-[901px]:col-span-5 bg-surface border border-line rounded-[12px] p-[28px] min-[651px]:p-[34px] sticky top-[106px]">
                  <div className="text-red text-[10px] font-black tracking-[1.8px] uppercase mb-[8px]">
                    FICHA DEL PROGRAMA
                  </div>
                  <h2 className="font-display text-[30px] uppercase text-navy leading-none mb-[22px]">
                    DETALLES E INSCRIPCIÓN
                  </h2>

                  <div className="space-y-[16px] text-[14px] border-t border-line pt-[18px] mb-[26px]">
                    <div>
                      <span className="block text-[11px] font-black uppercase text-[#7a869a] tracking-[1px]">
                        RECINTO DE ENTRENAMIENTO
                      </span>
                      <strong className="text-navy">
                        Centro Deportivo Linderos Park (Av. Teniente Merino 2569, Linderos, Buin)
                      </strong>
                    </div>

                    {programa.horarios && (
                      <div>
                        <span className="block text-[11px] font-black uppercase text-[#7a869a] tracking-[1px]">
                          DÍAS Y HORARIOS
                        </span>
                        <strong className="text-navy">{programa.horarios}</strong>
                      </div>
                    )}

                    {programa.edades && (
                      <div>
                        <span className="block text-[11px] font-black uppercase text-[#7a869a] tracking-[1px]">
                          DIRIGIDO A
                        </span>
                        <strong className="text-navy">{programa.edades}</strong>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-[12px]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-[7px] px-[20px] py-[15px] font-extrabold text-[13px] uppercase bg-[#25D366] text-white hover:brightness-95 transition-all"
                    >
                      CONSULTAR POR WHATSAPP ↗
                    </a>
                    <Link
                      href="/#inscripcion"
                      className="inline-flex items-center justify-center rounded-[7px] px-[20px] py-[15px] font-extrabold text-[13px] uppercase bg-navy text-white hover:bg-red transition-colors"
                    >
                      SOLICITAR INSCRIPCIÓN / CLASE DE PRUEBA
                    </Link>
                  </div>
                </aside>
              </div>

              {otrosProgramas.length > 0 && (
                <div className="mt-[64px] pt-[44px] border-t border-line">
                  <h3 className="font-display text-[30px] uppercase text-navy mb-[22px]">
                    OTROS <span className="text-red">PROGRAMAS DEPORTIVOS</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-4 gap-[16px]">
                    {otrosProgramas.map((otro) => (
                      <Link
                        key={otro.documentId || otro.id}
                        href={`/programas/detalle?slug=${encodeURIComponent(
                          otro.slug || otro.documentId || String(otro.id)
                        )}`}
                        className="bg-surface border border-line rounded-[10px] p-[20px] no-underline hover:border-navy transition-colors"
                      >
                        <small className="text-red text-[10px] font-black uppercase">
                          {otro.etiquetaNumero}
                        </small>
                        <div className="font-display text-[22px] uppercase text-navy leading-[1.08] mt-[6px]">
                          {otro.titulo}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      <Footer config={DEFAULT_GLOBAL_CONFIG} />
    </>
  );
}

export default function ProgramaDetallePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProgramaDetalleContenido />
    </Suspense>
  );
}