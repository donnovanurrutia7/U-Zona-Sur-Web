import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GlobalConfig, Noticia } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOTICIAS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

const FALLBACK_IMAGES = [
  '/assets/image_02a5ee.jpg',
  '/assets/gira-argentina-escuela.jpeg',
  '/assets/promocion-matricula-gratis.jpeg',
];

export const metadata: Metadata = {
  title: 'Noticias y Actualidad',
  description:
    'Entérate de las últimas noticias, torneos, actividades y novedades de las Escuelas Oficiales Universidad de Chile Zona Sur.',
};

export default async function NoticiasPage() {
  const [globalConfig, noticias] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<Noticia[]>(
      '/noticias?populate=*&sort[0]=fechaPublicacion:desc&sort[1]=createdAt:desc&pagination[pageSize]=100',
      []
    ),
  ]);

  const lista = noticias.length > 0 ? noticias : DEFAULT_NOTICIAS;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-surface min-h-[70vh] py-[56px] min-[651px]:py-[80px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <Link
            href="/#noticias"
            className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-navy hover:text-red transition-colors mb-[20px] no-underline"
          >
            ← VOLVER AL INICIO
          </Link>

          <div className="mb-[36px] min-[651px]:mb-[48px]">
            <span className="inline-block text-red text-[11px] font-black tracking-[2.4px] uppercase mb-[10px]">
              ARCHIVO DE NOTICIAS Y ACTIVIDADES
            </span>
            <h1 className="font-display uppercase leading-[0.95] tracking-[0.4px] text-[clamp(38px,5vw,60px)] text-navy m-0">
              TODAS LAS <span className="text-red">NOTICIAS.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 min-[651px]:grid-cols-2 min-[901px]:grid-cols-3 gap-[22px]">
            {lista.map((noticia, idx) => {
              const slugParam = noticia.slug || noticia.documentId || String(noticia.id);
              const href = `/noticias/detalle?slug=${encodeURIComponent(slugParam)}`;
              const fallbackImg = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
              const imgUrl = getStrapiMediaUrl(noticia.imagen, fallbackImg);

              return (
                <Link
                  key={noticia.documentId || noticia.id}
                  href={href}
                  className="group bg-white rounded-[12px] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-[3px] transition-all duration-200 flex flex-col no-underline border border-[#e2e8f0]/60"
                >
                  <div className="relative w-full aspect-[4/3] bg-navy overflow-hidden flex items-center justify-center">
                    <img
                      src={imgUrl}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-40 pointer-events-none"
                    />
                    <img
                      src={imgUrl}
                      alt={noticia.titulo}
                      className="relative z-10 w-full h-full object-contain block group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-[22px] flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-[10px] mb-[10px]">
                      {noticia.categoria && (
                        <span className="text-red text-[10px] font-black tracking-[1.2px] uppercase">
                          {noticia.categoria}
                        </span>
                      )}
                      {noticia.fechaPublicacion && (
                        <time className="text-[11px] font-semibold text-[#8a94a6] shrink-0">
                          {new Date(noticia.fechaPublicacion).toLocaleDateString('es-CL', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </time>
                      )}
                    </div>

                    <h2 className="font-display text-[26px] leading-[1.05] uppercase text-navy m-0 mb-[10px] group-hover:text-red transition-colors">
                      {noticia.titulo}
                    </h2>

                    {noticia.resumen && (
                      <p className="text-[#687488] text-[13.5px] leading-[1.6] m-0 mb-[18px] line-clamp-3 flex-1">
                        {noticia.resumen}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-[6px] text-[11px] font-black tracking-[1.3px] uppercase text-navy group-hover:text-red border-b-2 border-red self-start pb-[3px] transition-colors mt-auto">
                      LEER NOTICIA COMPLETA ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}