import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl, protegerNombresPropios } from '@/lib/strapi';
import { GlobalConfig, NosotrosSection, HistoriaPageData } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOSOTROS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nuestra Historia',
  description:
    'Conoce la trayectoria de las Escuelas Oficiales Universidad de Chile Zona Sur: una cultura deportiva inclusiva con presencia en San Bernardo, Paine, Pirque y Buin.',
  openGraph: {
    title: 'Nuestra Historia · Escuelas Oficiales U. de Chile Zona Sur',
    description:
      'Más que fútbol: formando personas y jugadores en la Zona Sur.',
  },
};

const DEFAULT_HISTORIA: Required<HistoriaPageData> = {
  kicker: '01 / QUIÉNES SOMOS • DESDE 2009',
  tituloPrincipal: 'FORMANDO FUTBOLISTAS',
  tituloDestacado: 'Y MEJORES PERSONAS.',
  bajada:
    'Fútbol Producciones Zona Sur SpA es una empresa deportiva con licencia exclusiva de Azul Azul S.A., concesionaria del Club Universidad de Chile, presente desde 2009 en San Bernardo, Buin, Paine y Pirque.',
  relatoKicker: 'IDENTIDAD Y PERTENENCIA',
  relatoTitulo: 'MÁS QUE UNA ESCUELA, LA FAMILIA AZUL.',
  parrafo1:
    'Desde el año 2009 desarrollamos nuestro proyecto de formación futbolística en la zona sur de la Región Metropolitana. Nuestra experiencia nos ha permitido crear una metodología adaptada a las capacidades, necesidades y etapas de desarrollo deportivo de cada jugador.',
  parrafo2:
    'Desde el año 2022 trabajamos por niveles de enseñanza, permitiendo que nuestros deportistas avancen progresivamente de acuerdo con sus capacidades, motivaciones y objetivos.',
  citaDestacada:
    'Creemos firmemente en el fútbol como una potente herramienta educativa, promoviendo una cultura deportiva inclusiva. Desde 2009 formando futbolistas y mejores personas.',
  hitosKicker: 'NUESTRO RECORRIDO',
  hitosTitulo: 'HITOS QUE MARCAN',
  hitosTituloDestacado: 'NUESTRO CAMINO.',
  hitos: [
    {
      etapa: '2009 • ORÍGENES ZONA SUR',
      titulo: 'Licencia oficial en la Zona Sur',
      descripcion:
        'Fútbol Producciones Zona Sur SpA inicia en 2009 el proyecto oficial con licencia exclusiva de Azul Azul S.A., acercando la metodología de Universidad de Chile a San Bernardo, Buin, Paine y Pirque.',
    },
    {
      etapa: '2022 • EVOLUCIÓN METODOLÓGICA',
      titulo: 'Enseñanza progresiva por niveles',
      descripcion:
        'Desde el año 2022 trabajamos por niveles de enseñanza, permitiendo que cada deportista avance progresivamente de acuerdo con sus capacidades, motivaciones y objetivos.',
    },
    {
      etapa: 'PROYECCIÓN Y EXPERIENCIAS',
      titulo: 'Del barrio al CDA y giras internacionales',
      descripcion:
        'Promovemos una cultura deportiva inclusiva con torneos nacionales, visitas al Centro Deportivo Azul, giras internacionales y filtros de captación hacia el fútbol formativo de la U.',
    },
  ],
  pilaresTitulo: 'Nuestros pilares institucionales',
  pilares: [
    { id: 1,numero: '01', nombre: 'Formación Integral' },
    { id: 2,numero: '02', nombre: 'Identidad Azul' },
    { id: 3,numero: '03', nombre: 'Inclusión Deportiva' },
    { id: 4,numero: '04', nombre: 'Metodología por Niveles' },
    { id: 5,numero: '05', nombre: 'Proyección Competitiva' },
  ],
  ctaKicker: '¡ÚNETE A LA FAMILIA AZUL!',
  ctaTitulo: 'Sé parte de nuestra historia en Zona Sur',
  ctaDescripcion:
    'Inscríbete hoy y vive una clase de prueba en San Bernardo, Paine, Buin o Pirque.',
};

export default async function HistoriaPage() {
  const [globalConfig, nosotrosData, historiaRaw] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<NosotrosSection>('/nosotros-section?populate=*', DEFAULT_NOSOTROS),
    fetchStrapi<HistoriaPageData>('/historia-page?populate=*', DEFAULT_HISTORIA),
  ]);

  const historia = {
    ...DEFAULT_HISTORIA,
    ...historiaRaw,
    hitos: historiaRaw?.hitos?.length ? historiaRaw.hitos : DEFAULT_HISTORIA.hitos,
  };

  const valores =
    historiaRaw?.pilares?.length
      ? historiaRaw.pilares
      : nosotrosData.valores?.length
        ? nosotrosData.valores
        : DEFAULT_HISTORIA.pilares;

  const photoUrl = getStrapiMediaUrl(
    nosotrosData.imagenEquipo,
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85'
  );


  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-white">
        {/* Cabecera */}
        <section className="bg-navy text-white py-[64px] min-[651px]:py-[88px]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <Link
              href="/#nosotros"
              className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-white/80 hover:text-[#ff6267] transition-colors mb-[24px] no-underline"
            >
              ← VOLVER A SOMOS ZONA SUR
            </Link>

            <div className="text-[#ff6267] text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              {historia.kicker}
            </div>

            <h1 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(42px,6vw,70px)] m-0 mb-[20px]">
              {historia.tituloPrincipal}
              <br />
              <span className="text-[#ff6267]">{historia.tituloDestacado}</span>
            </h1>

            <p className="text-white/80 text-[16px] leading-[1.8] max-w-[720px] m-0">
              {protegerNombresPropios(historia.bajada)}
            </p>
          </div>
        </section>

        {/* Relato Principal + Foto */}
        <section className="py-[68px] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto grid grid-cols-1 min-[901px]:grid-cols-2 gap-[40px] min-[901px]:gap-[64px] items-center">
            <div>
              <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
                {historia.relatoKicker}
              </span>
              <h2 className="font-display text-[36px] min-[651px]:text-[44px] uppercase leading-[1.02] text-navy m-0 mb-[20px]">
                {protegerNombresPropios(historia.relatoTitulo)}
              </h2>

              <p className="text-[#5e6a7e] text-[15.5px] leading-[1.85] mb-[16px]">
                {protegerNombresPropios(historia.parrafo1)}
              </p>

              <p className="text-[#5e6a7e] text-[15.5px] leading-[1.85] mb-[16px]">
                {protegerNombresPropios(historia.parrafo2)}
              </p>

              <p className="text-navy font-bold text-[15.5px] leading-[1.85] border-l-4 border-red pl-[16px] m-0">
                {protegerNombresPropios(historia.citaDestacada)}
              </p>
            </div>

            <div className="h-[360px] min-[901px]:h-[450px] rounded-[12px] overflow-hidden relative shadow-sm">
              <img
                src={photoUrl}
                alt="Historia Escuelas Oficiales Universidad de Chile Zona Sur"
                className="w-full h-full object-cover object-top block"
              />
              {nosotrosData.etiquetaFoto && (
                <div className="absolute bottom-[20px] left-[20px] bg-red text-white px-[16px] py-[12px] text-[11px] font-black tracking-[1px]">
                  {nosotrosData.etiquetaFoto}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Hitos / Línea de Tiempo */}
        <section className="py-[68px] bg-[#f7f9fc] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
              {historia.hitosKicker}
            </span>
            <h2 className="font-display text-[36px] min-[651px]:text-[44px] uppercase leading-[1.02] text-navy m-0 mb-[36px]">
              {historia.hitosTitulo}{' '}
              <span className="text-red">{historia.hitosTituloDestacado}</span>
            </h2>

            <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[22px]">
              {historia.hitos.map((hito, idx) => (
                <div
                  key={hito.id ?? `${hito.titulo}-${idx}`}
                  className="bg-white p-[28px] rounded-[12px] border border-[#e2e8f0] border-t-4 border-t-red shadow-sm"
                >
                  <span className="text-[#aab4c6] font-display text-[28px] leading-none block mb-[10px]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-red text-[10px] font-black tracking-[1.5px] uppercase block mb-[8px]">
                    {hito.etapa}
                  </span>
                  <h3 className="text-navy font-black text-[20px] mb-[12px]">{hito.titulo}</h3>
                  <p className="text-[#5e6a7e] text-[14px] leading-[1.75] m-0">
                    {protegerNombresPropios(hito.descripcion)}
                  </p>
                </div>
              ))}
            </div>

            {valores.length > 0 && (
              <div className="mt-[56px]">
                <h3 className="text-navy font-black text-[20px] mb-[20px]">
                  {historia.pilaresTitulo}
                </h3>
                <div className="grid grid-cols-2 min-[901px]:grid-cols-5 gap-[14px]">
                  {valores.map((v, idx) => (
                    <div
                      key={v.id ?? `${v.nombre}-${idx}`}
                      className="bg-white border-t-2 border-red p-[18px] rounded-b-[8px] font-extrabold text-[13px] text-ink"
                    >
                      <b className="block text-[#aab4c6] text-[12px] mb-[8px]">{v.numero}</b>
                      {v.nombre}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-[60px] bg-white">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <div className="bg-navy text-white rounded-[14px] p-[32px] min-[651px]:p-[44px] flex flex-col min-[901px]:flex-row items-start min-[901px]:items-center justify-between gap-[24px]">
              <div>
                <span className="text-[#ff6267] text-[11px] font-black tracking-[1.8px] uppercase block mb-[6px]">
                  {protegerNombresPropios(historia.ctaKicker)}
                </span>
                <h3 className="text-[24px] min-[651px]:text-[28px] font-black m-0 mb-[8px]">
                  {historia.ctaTitulo}
                </h3>
                <p className="text-white/80 text-[15px] m-0">
                  {protegerNombresPropios(historia.ctaDescripcion)}
                </p>
              </div>
              <div className="flex flex-wrap gap-[12px] shrink-0">
                <Link
                  href="/proyecto"
                  className="inline-flex items-center justify-center rounded-[8px] px-[22px] py-[15px] font-extrabold text-[12px] tracking-[0.5px] uppercase bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white hover:text-navy transition-all duration-200 no-underline"
                >
                  VER PROYECTO DEPORTIVO ↗
                </Link>
                <Link href="/#inscripcion" className="btn-rojo no-underline">
                  AGENDAR CLASE DE PRUEBA ↗
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}