import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GlobalConfig, NosotrosSection } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOSOTROS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const HITOS_HISTORIA = [
  {
    etapa: 'ORÍGENES • ZONA SUR',
    titulo: 'El nacimiento de un sueño azul',
    descripcion:
      'Las Escuelas Oficiales de Universidad de Chile Zona Sur nacen con el propósito de acercar la mística, identidad y metodología formativa del Club a las familias de San Bernardo, Paine, Buin y Pirque.',
  },
  {
    etapa: 'CRECIMIENTO REGIONAL',
    titulo: 'Consolidación de nuestras 4 sedes',
    descripcion:
      'Lo que comenzó como un espacio de encuentro deportivo se transformó en una comunidad con sedes activas en cuatro comunas, reuniendo a cientos de niños, niñas y jóvenes bajo un mismo escudo.',
  },
  {
    etapa: 'PROYECCIÓN Y EXPERIENCIAS',
    titulo: 'Del barrio al CDA y torneos internacionales',
    descripcion:
      'A lo largo de nuestra trayectoria hemos impulsado giras internacionales, participaciones en torneos nacionales, visitas al Centro Deportivo Azul y el paso de nuestros talentos al fútbol formativo de la U.',
  },
];

export default async function HistoriaPage() {
  const [globalConfig, nosotrosData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<NosotrosSection>('/nosotros-section?populate=*', DEFAULT_NOSOTROS),
  ]);

  const photoUrl = getStrapiMediaUrl(
    nosotrosData.imagenEquipo,
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85'
  );
  const valores = nosotrosData.valores ?? [];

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
              01 / NUESTRA HISTORIA • ZONA SUR
            </div>

            <h1 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(42px,6vw,70px)] m-0 mb-[20px]">
              NUESTRA HISTORIA
              <br />
              <span className="text-[#ff6267]">EN LA ZONA SUR.</span>
            </h1>

            <p className="text-white/80 text-[16px] leading-[1.8] max-w-[700px] m-0">
              Conoce cómo nació y creció la familia azul en San Bernardo, Paine, Buin y Pirque,
              formando generaciones de deportistas dentro y fuera de la cancha.
            </p>
          </div>
        </section>

        {/* Relato Principal + Foto */}
        <section className="py-[68px] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto grid grid-cols-1 min-[901px]:grid-cols-2 gap-[40px] min-[901px]:gap-[64px] items-center">
            <div>
              <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
                IDENTIDAD Y PERTENENCIA
              </span>
              <h2 className="font-display text-[36px] min-[651px]:text-[44px] uppercase leading-[1.02] text-navy m-0 mb-[20px]">
                MÁS QUE UNA ESCUELA, UNA COMUNIDAD.
              </h2>

              {nosotrosData.parrafo1 && (
                <p className="text-[#5e6a7e] text-[15.5px] leading-[1.85] mb-[16px]">
                  {nosotrosData.parrafo1}
                </p>
              )}

              {nosotrosData.parrafo2 && (
                <p className="text-[#5e6a7e] text-[15.5px] leading-[1.85] mb-[16px]">
                  {nosotrosData.parrafo2}
                </p>
              )}

              <p className="text-[#5e6a7e] text-[15.5px] leading-[1.85] m-0">
                Cada entrenamiento refleja el compromiso de un cuerpo técnico profesional y el
                acompañamiento constante de las familias, construyendo una historia marcada por el
                esfuerzo, la pasión por los colores y el desarrollo humano de cada alumno.
              </p>
            </div>

            <div className="h-[360px] min-[901px]:h-[450px] rounded-[12px] overflow-hidden relative shadow-sm">
              <img
                src={photoUrl}
                alt="Historia Escuelas Oficiales Universidad de Chile Zona Sur"
                className="w-full h-full object-cover object-center block"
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
              NUESTRO RECORRIDO
            </span>
            <h2 className="font-display text-[36px] min-[651px]:text-[44px] uppercase leading-[1.02] text-navy m-0 mb-[36px]">
              HITOS QUE MARCAN <span className="text-red">NUESTRO CAMINO.</span>
            </h2>

            <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[22px]">
              {HITOS_HISTORIA.map((hito, idx) => (
                <div
                  key={hito.titulo}
                  className="bg-white p-[28px] rounded-[12px] border border-[#e2e8f0] border-t-4 border-t-red shadow-sm"
                >
                  <span className="text-[#aab4c6] font-display text-[28px] leading-none block mb-[10px]">
                    0{idx + 1}
                  </span>
                  <span className="text-red text-[10px] font-black tracking-[1.5px] uppercase block mb-[8px]">
                    {hito.etapa}
                  </span>
                  <h3 className="text-navy font-black text-[20px] mb-[12px]">{hito.titulo}</h3>
                  <p className="text-[#5e6a7e] text-[14px] leading-[1.75] m-0">
                    {hito.descripcion}
                  </p>
                </div>
              ))}
            </div>

            {valores.length > 0 && (
              <div className="mt-[56px]">
                <h3 className="text-navy font-black text-[20px] mb-[20px]">
                  Los valores que nos definen desde el primer día
                </h3>
                <div className="grid grid-cols-2 min-[901px]:grid-cols-5 gap-[14px]">
                  {valores.map((v) => (
                    <div
                      key={v.id}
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
                <h3 className="text-[24px] min-[651px]:text-[28px] font-black m-0 mb-[8px]">
                  Sé parte de nuestra historia en Zona Sur
                </h3>
                <p className="text-white/80 text-[15px] m-0">
                  Inscríbete hoy y vive una clase de prueba gratuita en cualquiera de nuestras sedes.
                </p>
              </div>
              <div className="flex flex-wrap gap-[12px] shrink-0">
                <Link
                  href="/proyecto"
                  className="inline-flex items-center justify-center rounded-[7px] px-[22px] py-[15px] font-extrabold text-[12px] border border-white/30 text-white hover:bg-white/10 transition-colors no-underline"
                >
                  VER PROYECTO DEPORTIVO ↗
                </Link>
                <Link
                  href="/#inscripcion"
                  className="inline-flex items-center justify-center rounded-[7px] px-[24px] py-[15px] font-extrabold text-[12px] bg-red text-white hover:bg-red-hover transition-colors no-underline"
                >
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