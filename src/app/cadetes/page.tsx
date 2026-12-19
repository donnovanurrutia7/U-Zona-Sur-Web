import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GlobalConfig, JugadorCadete } from '@/types/strapi';
import { DEFAULT_CADETES, DEFAULT_GLOBAL_CONFIG } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nuestros Jugadores en Cadetes U. de Chile',
  description:
    'Conoce a los jugadores formados en nuestras escuelas y en el Centro de Formación y Perfeccionamiento (CFYP) que han dado el salto al fútbol formativo de Universidad de Chile.',
  openGraph: {
    title: 'Jugadores en Cadetes · Escuelas Oficiales U. de Chile Zona Sur',
    description:
      'Talentos de nuestra Zona Sur proyectados al fútbol formativo de Universidad de Chile.',
  },
};

const FALLBACK_CADETE_IMG =
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80';

export default async function CadetesPage() {
  const [globalConfig, cadetesData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<JugadorCadete[]>('/jugador-cadetes?populate=*&sort=createdAt:desc', []),
  ]);

  

  const jugadores = cadetesData.length > 0 ? cadetesData : DEFAULT_CADETES;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-white min-h-[75vh] py-[64px] min-[651px]:py-[92px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="max-w-[780px] mb-[48px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              PROYECCIÓN AL FÚTBOL FORMATIVO · CDA
            </div>
            <h1 className="font-display uppercase leading-[0.9] tracking-[0.3px] text-[clamp(42px,6vw,70px)] text-navy m-0 mb-[18px]">
              NUESTROS JUGADORES EN <span className="text-red">CADETES U. DE CHILE.</span>
            </h1>
            <p className="text-[#5e6a7e] text-[15.5px] leading-[1.8] m-0">
              El trabajo desarrollado en nuestras escuelas y en nuestro Centro de Formación y
              Perfeccionamiento (CFYP) nos ha permitido aportar jugadores al fútbol formativo de
              Universidad de Chile, brindando oportunidades reales de crecimiento y proyección
              deportiva.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[651px]:grid-cols-2 min-[901px]:grid-cols-3 gap-[22px]">
            {jugadores.map((jugador) => {
              const fotoUrl = getStrapiMediaUrl(jugador.foto, FALLBACK_CADETE_IMG);
              return (
                <article
                  key={jugador.documentId || jugador.id}
                  className="bg-surface border border-line rounded-[12px] overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-navy overflow-hidden">
                    <img
                      src={fotoUrl}
                      alt={jugador.nombre}
                      className="w-full h-full object-cover object-top block"
                    />
                    {jugador.anioIngreso && (
                      <span className="absolute top-[14px] right-[14px] bg-navy text-white text-[10px] font-black tracking-[1.2px] uppercase px-[12px] py-[6px] rounded-[5px]">
                        INGRESO {jugador.anioIngreso}
                      </span>
                    )}
                  </div>
                  <div className="p-[26px] flex-1 flex flex-col">
                    <div className="text-red text-[10px] font-black tracking-[1.5px] uppercase mb-[6px]">
                      {jugador.categoria || 'Fútbol Formativo U. de Chile'}
                      {jugador.posicion ? ` · ${jugador.posicion}` : ''}
                    </div>
                    <h2 className="font-display text-[30px] uppercase text-navy leading-[1.02] m-0 mb-[12px]">
                      {jugador.nombre}
                    </h2>
                    {jugador.historia && (
                      <p className="text-[13.5px] text-[#5e6a7e] leading-[1.75] m-0">
                        {jugador.historia}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-[56px] bg-surface border border-line rounded-[12px] p-[30px] min-[651px]:p-[40px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[20px]">
            <div>
              <span className="text-red text-[10px] font-black tracking-[1.8px] uppercase block mb-[6px]">
                CENTRO DE FORMACIÓN Y PERFECCIONAMIENTO
              </span>
              <h2 className="font-display text-[32px] uppercase text-navy leading-none m-0 mb-[8px]">
                CONOCE EL PROGRAMA CFYP EN LINDEROS PARK
              </h2>
              <p className="text-[#5e6a7e] text-[14px] m-0">
                Preparación de alta exigencia orientada a la proyección hacia el fútbol formativo.
              </p>
            </div>
            <Link
              href="/programas/detalle?slug=cfyp"
              className="inline-flex items-center justify-center rounded-[7px] px-[24px] py-[15px] font-extrabold text-[12px] uppercase bg-navy text-white hover:bg-red transition-colors shrink-0"
            >
              VER PROGRAMA CFYP ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}