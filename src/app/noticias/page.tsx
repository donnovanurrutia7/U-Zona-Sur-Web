import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GlobalConfig, Noticia } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOTICIAS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const FALLBACK_IMAGES = [
  '/assets/image_02a5ee.jpg',
  '/assets/gira-argentina-escuela.jpeg',
  '/assets/promocion-matricula-gratis.jpeg',
];

export default async function TodasLasNoticiasPage() {
  const [globalConfig, noticias] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<Noticia[]>('/noticias?populate=*&sort=fechaPublicacion:desc', []),
  ]);

  const listaNoticias = noticias.length > 0 ? noticias : DEFAULT_NOTICIAS;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-surface min-h-screen">
        <section className="bg-navy text-white py-[60px] min-[651px]:py-[80px]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <Link
              href="/#noticias"
              className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-white/80 hover:text-[#ff6267] transition-colors mb-[20px]"
            >
              ← VOLVER AL INICIO
            </Link>

            <div className="text-[#ff6267] text-[11px] font-black tracking-[2px] uppercase mb-[12px]">
              ACTUALIDAD • ZONA SUR
            </div>

            <h1 className="font-display uppercase leading-[0.94] tracking-[0.3px] text-[clamp(42px,6vw,68px)] m-0">
              TODAS LAS <span className="text-[#ff6267]">NOTICIAS Y ACTIVIDADES.</span>
            </h1>
          </div>
        </section>

        <section className="py-[64px]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto grid grid-cols-1 min-[901px]:grid-cols-3 gap-[22px]">
            {listaNoticias.map((noticia, idx) => {
              const fallbackImg = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
              const imgUrl = getStrapiMediaUrl(noticia.imagen, fallbackImg);
              const href = `/noticias/detalle?slug=${encodeURIComponent(noticia.slug || noticia.documentId || String(noticia.id))}`;

              return (
                <article
                  key={noticia.documentId || noticia.id}
                  className="group bg-white rounded-[10px] overflow-hidden flex flex-col shadow-[0_4px_20px_#061f620a] hover:-translate-y-[3px] transition-all duration-200"
                >
                  <Link href={href} className="block overflow-hidden bg-navy">
                    <img
                      src={imgUrl}
                      alt={noticia.titulo}
                      className="w-full h-[240px] object-cover block group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  <div className="p-[24px] flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-[10px]">
                      {noticia.categoria && (
                        <small className="text-red text-[10px] font-black tracking-[1px] uppercase">
                          {noticia.categoria}
                        </small>
                      )}
                      {noticia.fechaPublicacion && (
                        <span className="text-[11px] text-[#8b96a8] font-semibold">
                          {new Date(noticia.fechaPublicacion).toLocaleDateString('es-CL', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      )}
                    </div>

                    <Link href={href} className="no-underline">
                      <h2 className="font-display text-[29px] leading-[1.05] uppercase text-navy my-[12px] group-hover:text-red transition-colors">
                        {noticia.titulo}
                      </h2>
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
        </section>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}