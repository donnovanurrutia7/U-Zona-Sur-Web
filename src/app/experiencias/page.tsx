import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { ExperienciaInternacional, GlobalConfig } from '@/types/strapi';
import { DEFAULT_EXPERIENCIAS, DEFAULT_GLOBAL_CONFIG } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

const FALLBACK_EXP_IMG =
  'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1100&q=80';

export const metadata: Metadata = {
  title: 'Experiencias',
  description:
    'Conoce las experiencias, giras, torneos nacionales y visitas al Centro Deportivo Azul de nuestros jugadores y familias.',
};

export default async function ExperienciasPage() {
  const [globalConfig, experienciasData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<ExperienciaInternacional[]>(
      '/experiencia-internacionals?populate=*&sort=anio:desc',
      []
    ),
  ]);

  const experiencias =
    experienciasData.length > 0 ? experienciasData : DEFAULT_EXPERIENCIAS;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-surface min-h-[75vh] py-[64px] min-[651px]:py-[92px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="max-w-[780px] mb-[48px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              GIRAS DEPORTIVAS INTERNACIONALES
            </div>
            <h1 className="font-display uppercase leading-[0.9] tracking-[0.3px] text-[clamp(42px,6vw,70px)] text-navy m-0 mb-[18px]">
              EXPERIENCIAS QUE <span className="text-red">FORMAN PARA LA VIDA.</span>
            </h1>
            <p className="text-[#5e6a7e] text-[15.5px] leading-[1.8] m-0">
              Nuestros jugadores tienen la posibilidad de participar en giras deportivas
              internacionales que amplían sus horizontes futbolísticos, formativos y culturales.
            </p>
          </div>

          <div className="space-y-[32px]">
            {experiencias.map((exp) => {
              const portadaUrl = getStrapiMediaUrl(exp.portada, FALLBACK_EXP_IMG);
              return (
                <article
                  key={exp.documentId || exp.id}
                  className="bg-white border border-line rounded-[14px] overflow-hidden shadow-sm grid grid-cols-1 min-[901px]:grid-cols-12"
                >
                  <div className="min-[901px]:col-span-5 relative bg-navy">
                    <img
                      src={portadaUrl}
                      alt={exp.titulo}
                      className="w-full h-full min-h-[280px] max-h-[420px] object-cover object-top block"
                    />
                    {exp.destacada && (
                      <span className="absolute top-[16px] left-[16px] bg-red text-white text-[10px] font-black tracking-[1.4px] uppercase px-[12px] py-[6px] rounded-[5px]">
                        PRÓXIMA GIRA INTERNACIONAL
                      </span>
                    )}
                  </div>

                  <div className="min-[901px]:col-span-7 p-[28px] min-[651px]:p-[40px] flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-[12px] text-[11px] font-black tracking-[1.5px] uppercase text-red mb-[10px]">
                      {exp.destino && <span>{exp.destino}</span>}
                      {exp.destino && exp.anio && <span>·</span>}
                      {exp.anio && <span>{exp.anio}</span>}
                    </div>

                    <h2 className="font-display text-[36px] min-[651px]:text-[44px] uppercase text-navy leading-[0.96] m-0 mb-[16px]">
                      {exp.titulo}
                    </h2>

                    {exp.descripcion && (
                      <p className="text-[#5e6a7e] text-[15px] leading-[1.8] m-0 mb-[24px] whitespace-pre-line">
                        {exp.descripcion}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-[12px]">
                      <a
                        href={`https://wa.me/56994320808?text=${encodeURIComponent(
                          `¡Hola! Quisiera recibir información sobre ${exp.titulo}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-[7px] px-[20px] py-[13px] font-extrabold text-[12px] uppercase bg-navy text-white hover:bg-red transition-colors"
                      >
                        CONSULTAR POR ESTA GIRA ↗
                      </a>
                      {exp.videoUrl && (
                        <a
                          href={exp.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-[7px] px-[20px] py-[13px] font-extrabold text-[12px] uppercase border border-navy text-navy hover:bg-navy hover:text-white transition-colors"
                        >
                          VER VIDEO RESUMEN ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-[48px] text-center">
            <Link
              href="/galeria"
              className="inline-flex items-center justify-center rounded-[7px] px-[24px] py-[15px] font-extrabold text-[12px] uppercase bg-red text-white hover:bg-red-hover transition-colors"
            >
              EXPLORAR GALERÍA MULTIMEDIA ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}