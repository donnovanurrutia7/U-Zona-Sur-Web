import Link from 'next/link';
import { Noticia } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface NoticiasProps {
  noticias: Noticia[];
}

const FALLBACK_IMAGES = [
  '/assets/image_02a5ee.jpg',
  '/assets/gira-argentina-escuela.jpeg',
  '/assets/promocion-matricula-gratis.jpeg',
];

export default function Noticias({ noticias }: NoticiasProps) {
  const visibles = noticias.slice(0, 6);

  return (
    <section id="noticias" className="bg-surface py-[75px] min-[651px]:py-[105px]">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="flex flex-col min-[901px]:flex-row min-[901px]:items-end justify-between gap-[20px]">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              02 / NOTICIAS Y ACTIVIDADES
            </div>
            <h2 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 text-navy">
              LA ESCUELA SE VIVE
              <br />
              <span className="text-red">DENTRO Y FUERA DE LA CANCHA.</span>
            </h2>
          </div>

          <Link
            href="/noticias"
            className="inline-flex items-center gap-[8px] text-navy text-[12px] font-black border-b border-red pb-[5px] hover:text-red transition-colors self-start min-[901px]:self-end"
          >
            VER TODAS LAS NOTICIAS ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[18px] mt-[42px]">
          {visibles.map((noticia, idx) => {
            const fallbackImg = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
            const imgUrl = getStrapiMediaUrl(noticia.imagen, fallbackImg);
            const href = `/noticias/detalle?slug=${encodeURIComponent(noticia.slug || noticia.documentId || String(noticia.id))}`;

            return (
              <article
                key={noticia.documentId || noticia.id}
                className="group bg-white rounded-[10px] overflow-hidden flex flex-col shadow-[0_4px_20px_#061f620a] hover:-translate-y-[3px] transition-all duration-200"
              >
                <Link
                  href={href}
                  className="relative w-full aspect-[4/3] overflow-hidden bg-navy flex items-center justify-center"
                >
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
                </Link>

                <div className="p-[24px] flex flex-col flex-1">
                  {noticia.categoria && (
                    <small className="text-red text-[10px] font-black tracking-[1px] uppercase">
                      {noticia.categoria}
                    </small>
                  )}

                  <Link href={href} className="no-underline">
                    <h3 className="font-display text-[29px] leading-[1.05] uppercase text-navy my-[12px] group-hover:text-red transition-colors">
                      {noticia.titulo}
                    </h3>
                  </Link>

                  {noticia.resumen && (
                    <p className="text-[13px] leading-[1.7] text-[#687488] m-0 flex-1">
                      {noticia.resumen}
                    </p>
                  )}

                  <div className="mt-[19px]">
                    <Link
                      href={href}
                      className="inline-block text-navy text-[12px] font-black border-b border-red pb-[5px] group-hover:text-red transition-colors"
                    >
                      LEER NOTICIA COMPLETA ↗
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-[42px] text-center">
          <Link
            href="/noticias"
            className="inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[26px] py-[15px] font-extrabold text-[13px] tracking-[0.8px] uppercase bg-navy text-white hover:bg-red transition-colors"
          >
            VER TODAS LAS NOTICIAS ↗
          </Link>
        </div>
      </div>
    </section>
  );
}