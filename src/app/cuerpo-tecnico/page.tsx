import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { CuerpoTecnico, GlobalConfig } from '@/types/strapi';
import { DEFAULT_CUERPO_TECNICO, DEFAULT_GLOBAL_CONFIG } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

const FALLBACK_COACH_IMG =
  'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80';

export const metadata: Metadata = {
  title: 'Organigrama y Cuerpo Técnico',
  description:
    'Conoce al equipo de profesionales, entrenadores y profesores comprometidos con el desarrollo deportivo y humano en Escuelas Oficiales Universidad de Chile Zona Sur.',
};

export default async function CuerpoTecnicoPage() {
  const [globalConfig, equipoData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<CuerpoTecnico[]>('/cuerpo-tecnicos?populate=*&sort=orden:asc', []),
  ]);

  const equipo = equipoData.length > 0 ? equipoData : DEFAULT_CUERPO_TECNICO;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-surface min-h-[75vh] py-[64px] min-[651px]:py-[92px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="max-w-[760px] mb-[48px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              EQUIPO MULTIDISCIPLINARIO · ZONA SUR
            </div>
            <h1 className="font-display uppercase leading-[0.9] tracking-[0.3px] text-[clamp(42px,6vw,70px)] text-navy m-0 mb-[18px]">
              NUESTRO <span className="text-red">CUERPO TÉCNICO.</span>
            </h1>
            <p className="text-[#5e6a7e] text-[15.5px] leading-[1.8] m-0">
              Profesionales comprometidos con el desarrollo deportivo y humano de cada estudiante:
              entrenadores de fútbol, profesores de educación física, preparadores físicos,
              preparadores de arqueros, kinesiólogo, psicóloga deportiva y nutricionista.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[651px]:grid-cols-2 min-[1024px]:grid-cols-4 gap-[20px]">
            {equipo.map((miembro) => {
              const fotoUrl = getStrapiMediaUrl(miembro.foto, FALLBACK_COACH_IMG);
              return (
                <article
                  key={miembro.documentId || miembro.id}
                  className="bg-white border border-line rounded-[12px] overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="aspect-[4/3] bg-navy overflow-hidden">
                    <img
                      src={fotoUrl}
                      alt={miembro.nombre}
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>
                  <div className="p-[22px] flex-1 flex flex-col">
                    {miembro.especialidad && (
                      <span className="text-red text-[10px] font-black tracking-[1.4px] uppercase mb-[8px]">
                        {miembro.especialidad}
                      </span>
                    )}
                    <h2 className="font-display text-[26px] uppercase text-navy leading-[1.04] m-0 mb-[6px]">
                      {miembro.nombre}
                    </h2>
                    <div className="text-[11.5px] font-extrabold text-[#7a869a] uppercase tracking-[0.8px] mb-[12px]">
                      {miembro.cargo}
                    </div>
                    {miembro.descripcion && (
                      <p className="text-[13px] text-[#5e6a7e] leading-[1.7] m-0">
                        {miembro.descripcion}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-[56px] bg-navy text-white rounded-[12px] p-[30px] min-[651px]:p-[40px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[20px]">
            <div>
              <h2 className="font-display text-[32px] uppercase leading-none m-0 mb-[8px]">
                ENTRENA CON PROFESIONALES <span className="text-red">DE NUESTRAS ESCUELAS OFICIALES</span>
              </h2>
              <p className="text-white/80 text-[14px] m-0">
                Agenda tu clase de prueba en San Bernardo, Paine, Pirque o Buin (Linderos Park).
              </p>
            </div>
            <Link
              href="/#inscripcion"
              className="inline-flex items-center justify-center rounded-[7px] px-[24px] py-[15px] font-extrabold text-[12px] uppercase bg-red text-white hover:bg-red-hover transition-colors shrink-0"
            >
              AGENDAR CLASE DE PRUEBA ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}