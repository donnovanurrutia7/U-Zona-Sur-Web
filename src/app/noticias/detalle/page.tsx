'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { Noticia } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOTICIAS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function RenderContenido({ contenido, resumen }: { contenido: unknown; resumen?: string }) {
  if (typeof contenido === 'string') {
    const parrafos = contenido.split(/\n+/).filter((p) => p.trim().length > 0);
    return (
      <div className="space-y-[18px] text-[#4a5568] text-[16px] leading-[1.85]">
        {parrafos.map((parrafo, i) => (
          <p key={i} className="m-0">{parrafo}</p>
        ))}
      </div>
    );
  }

  if (Array.isArray(contenido)) {
    return (
      <div className="space-y-[18px] text-[#4a5568] text-[16px] leading-[1.85]">
        {contenido.map((block: any, i: number) => {
          if (block.type === 'paragraph') {
            const texto = block.children?.map((c: any) => c.text).join('') || '';
            if (!texto.trim()) return null;
            return (
              <p key={i} className="m-0">
                {block.children?.map((child: any, j: number) => {
                  let el: React.ReactNode = child.text;
                  if (child.bold) el = <strong key={j} className="text-navy font-bold">{el}</strong>;
                  if (child.italic) el = <em key={j}>{el}</em>;
                  return <span key={j}>{el}</span>;
                })}
              </p>
            );
          }
          if (block.type === 'heading') {
            const texto = block.children?.map((c: any) => c.text).join('') || '';
            return (
              <h2 key={i} className="font-display text-[28px] uppercase text-navy mt-[28px] mb-[8px]">
                {texto}
              </h2>
            );
          }
          if (block.type === 'list') {
            const Tag = block.format === 'ordered' ? 'ol' : 'ul';
            return (
              <Tag key={i} className="pl-[22px] space-y-[8px] list-disc">
                {block.children?.map((item: any, k: number) => (
                  <li key={k}>{item.children?.map((c: any) => c.text).join('')}</li>
                ))}
              </Tag>
            );
          }
          if (block.type === 'image' && block.image?.url) {
            const src = block.image.url.startsWith('http')
              ? block.image.url
              : `${process.env.NEXT_PUBLIC_STRAPI_URL || ''}${block.image.url}`;
            return (
              <div key={i} className="my-[24px] rounded-[10px] overflow-hidden">
                <img src={src} alt={block.image.alternativeText || ''} className="w-full h-auto block" />
              </div>
            );
          }
          return null;
        })}
      </div>
    );
  }

  return resumen ? (
    <p className="text-[#4a5568] text-[16px] leading-[1.85] m-0">{resumen}</p>
  ) : null;
}

function NoticiaDetalleContenido() {
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  const [noticias, setNoticias] = useState<Noticia[]>(DEFAULT_NOTICIAS);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!strapiUrl) {
      setCargando(false);
      return;
    }

    fetch(`${strapiUrl}/api/noticias?populate=*&sort[0]=fechaPublicacion:desc&sort[1]=createdAt:desc&pagination[pageSize]=100`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setNoticias(json.data);
        }
      })
      .catch(() => {})
      .finally(() => setCargando(false));
  }, []);

  const noticia = noticias.find(
    (n) =>
      n.slug === slug ||
      n.documentId === slug ||
      String(n.id) === slug
  );

  const relacionadas = noticias
    .filter((n) => (n.documentId || n.id) !== (noticia?.documentId || noticia?.id))
    .slice(0, 3);

  const imgUrl = noticia
    ? getStrapiMediaUrl(noticia.imagen, '/assets/image_02a5ee.jpg')
    : '/assets/image_02a5ee.jpg';

  return (
    <>
      <Navbar config={DEFAULT_GLOBAL_CONFIG} />
      <main className="bg-white min-h-[70vh]">
        {cargando ? (
          <div className="w-[min(860px,calc(100%-44px))] mx-auto py-[80px] text-navy font-bold">
            Cargando noticia...
          </div>
        ) : !noticia ? (
          <div className="w-[min(860px,calc(100%-44px))] mx-auto py-[80px]">
            <h1 className="font-display text-[42px] uppercase text-navy mb-[16px]">
              NOTICIA NO ENCONTRADA
            </h1>
            <Link
              href="/noticias"
              className="inline-block text-red font-extrabold text-[13px] uppercase"
            >
              ← VOLVER A TODAS LAS NOTICIAS
            </Link>
          </div>
        ) : (
          <article className="py-[56px] min-[651px]:py-[80px]">
            <div className="w-[min(860px,calc(100%-44px))] mx-auto">
              <Link
                href="/noticias"
                className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-navy hover:text-red transition-colors mb-[24px]"
              >
                ← VOLVER A NOTICIAS
              </Link>

              <div className="flex flex-wrap items-center gap-[14px] mb-[14px]">
                {noticia.categoria && (
                  <span className="bg-red text-white text-[10px] font-black tracking-[1.2px] uppercase px-[12px] py-[5px] rounded-[4px]">
                    {noticia.categoria}
                  </span>
                )}
                {noticia.fechaPublicacion && (
                  <time className="text-[13px] font-bold text-[#687488]">
                    {new Date(noticia.fechaPublicacion).toLocaleDateString('es-CL', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </time>
                )}
              </div>

              <h1 className="font-display uppercase leading-[0.98] tracking-[0.3px] text-[clamp(36px,5vw,58px)] text-navy m-0 mb-[28px]">
                {noticia.titulo}
              </h1>

              <div className="rounded-[12px] overflow-hidden bg-navy mb-[36px] shadow-sm">
                <img
                  src={imgUrl}
                  alt={noticia.titulo}
                  className="w-full max-h-[540px] object-cover object-top block"
                />
              </div>

              {noticia.resumen && (
                <p className="text-navy font-bold text-[18px] leading-[1.7] border-l-4 border-red pl-[18px] mb-[28px]">
                  {noticia.resumen}
                </p>
              )}

              <RenderContenido contenido={noticia.contenido} resumen={noticia.resumen} />

              <div className="mt-[48px] bg-navy text-white rounded-[12px] p-[28px] min-[651px]:p-[36px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[20px]">
                <div>
                  <h2 className="text-[20px] font-black m-0 mb-[6px]">
                    ¿Quieres ser parte de Escuelas Oficiales U. de Chile?
                  </h2>
                  <p className="text-white/80 text-[14px] m-0">
                    Agenda tu clase de prueba gratuita en San Bernardo, Paine, Buin o Pirque.
                  </p>
                </div>
                <Link
                  href="/#inscripcion"
                  className="inline-flex items-center justify-center rounded-[7px] px-[22px] py-[14px] font-extrabold text-[12px] uppercase bg-red text-white hover:bg-red-hover transition-colors shrink-0"
                >
                  INSCRIBIRME AHORA ↗
                </Link>
              </div>
            </div>
          </article>
        )}

        {relacionadas.length > 0 && (
          <section className="bg-surface py-[60px] border-t border-[#e2e8f0]">
            <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
              <h2 className="font-display text-[32px] uppercase text-navy mb-[28px]">
                OTRAS <span className="text-red">NOTICIAS</span>
              </h2>
              <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[18px]">
                {relacionadas.map((rel) => {
                  const relHref = `/noticias/detalle?slug=${encodeURIComponent(rel.slug || rel.documentId || String(rel.id))}`;
                  const relImg = getStrapiMediaUrl(rel.imagen, '/assets/image_02a5ee.jpg');
                  return (
                    <Link
                      key={rel.documentId || rel.id}
                      href={relHref}
                      className="group bg-white rounded-[10px] overflow-hidden no-underline shadow-sm"
                    >
                      <img
                        src={relImg}
                        alt={rel.titulo}
                        className="w-full h-[190px] object-cover object-top block"
                      />
                      <div className="p-[20px]">
                        {rel.categoria && (
                          <small className="text-red text-[10px] font-black uppercase">
                            {rel.categoria}
                          </small>
                        )}
                        <h3 className="font-display text-[24px] leading-[1.08] uppercase text-navy mt-[8px] mb-0 group-hover:text-red transition-colors">
                          {rel.titulo}
                        </h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer config={DEFAULT_GLOBAL_CONFIG} />
    </>
  );
}

export default function NoticiaDetallePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <NoticiaDetalleContenido />
    </Suspense>
  );
}