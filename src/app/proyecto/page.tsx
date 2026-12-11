import Link from 'next/link';
import { fetchStrapi } from '@/lib/strapi-server';
import { protegerNombresPropios } from '@/lib/strapi';
import { GlobalConfig, NosotrosSection } from '@/types/strapi';
import { DEFAULT_GLOBAL_CONFIG, DEFAULT_NOSOTROS } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ASPECTOS_METODOLOGIA = [
  {
    titulo: 'Físico',
    descripcion:
      'Desarrollo de capacidades coordinativas, velocidad, resistencia y prevención de lesiones acorde a cada etapa de crecimiento.',
  },
  {
    titulo: 'Técnico',
    descripcion:
      'Dominio del balón, pase, recepción, conducción y remate mediante repetición lúdica y progresiva.',
  },
  {
    titulo: 'Táctico',
    descripcion:
      'Comprensión del juego colectivo, ocupación racional de espacios y toma de decisiones en cancha.',
  },
  {
    titulo: 'Psicológico',
    descripcion:
      'Fortalecimiento de la confianza, resiliencia, manejo de la frustración y trabajo en equipo.',
  },
  {
    titulo: 'Reglamentario',
    descripcion:
      'Conocimiento de las reglas del juego, juego limpio (fair play) y respeto por compañeros, rivales y árbitros.',
  },
];

const BENEFICIOS = [
  'Filtros de captación para el ingreso al fútbol formativo de Universidad de Chile.',
  'Visitas exclusivas al Centro Deportivo Azul (CDA).',
  'Desfile de Escuelas Oficiales en la previa de encuentros del plantel profesional en el Estadio Nacional.',
  'Participación en el Torneo Nacional de Escuelas Oficiales.',
  'Participación en campeonatos nacionales.',
  'Participación en giras deportivas internacionales.',
  'Uso exclusivo del uniforme Adidas de Escuelas Oficiales.',
  'Beneficio de descuento del 15% en Tienda Azul.',
];

export default async function ProyectoPage() {
  const [globalConfig, nosotrosData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<NosotrosSection>('/nosotros-section?populate=*', DEFAULT_NOSOTROS),
  ]);

  const valores = nosotrosData.valores ?? [];

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-white">
        {/* Cabecera Institucional */}
        <section className="bg-navy text-white py-[64px] min-[651px]:py-[88px]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <Link
              href="/#proyeccion"
              className="inline-flex items-center gap-[8px] text-[12px] font-extrabold tracking-[1.5px] uppercase text-white/80 hover:text-[#ff6267] transition-colors mb-[24px]"
            >
              ← VOLVER A PROYECCIÓN DEPORTIVA
            </Link>

            <div className="text-[#ff6267] text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              PROYECTO FORMATIVO • ZONA SUR
            </div>

            <h1 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(42px,6vw,70px)] m-0 mb-[20px]">
              FORMANDO PERSONAS
              <br />
              <span className="text-[#ff6267]">Y FUTBOLISTAS.</span>
            </h1>

            <p className="text-white/80 text-[16px] leading-[1.8] max-w-[700px] m-0">
              {protegerNombresPropios(
                'Conoce nuestra misión, visión, metodología oficial, convicciones y beneficios exclusivos de las Escuelas Oficiales de Universidad de Chile en la Zona Sur.'
              )}
            </p>
          </div>
        </section>

        {/* Misión y Visión */}
        <section className="py-[68px] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto grid grid-cols-1 min-[901px]:grid-cols-2 gap-[36px]">
            <div className="bg-[#f7f9fc] p-[32px] rounded-[12px] border border-[#e2e8f0]">
              <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
                01 / NUESTRA MISIÓN
              </span>
              <h2 className="text-navy text-[24px] font-black mb-[14px]">
                Formación integral e inclusiva
              </h2>
              <p className="text-[#5e6a7e] text-[15px] leading-[1.85] m-0">
                Entregar una formación futbolística integral y de calidad, mediante una metodología
                de enseñanza progresiva, inclusiva y adaptada a las necesidades de cada deportista.
                Buscamos potenciar las capacidades futbolísticas de nuestros alumnos y alumnas,
                promoviendo valores y habilidades sociales que contribuyan a su desarrollo deportivo
                y personal.
              </p>
            </div>

            <div className="bg-[#f7f9fc] p-[32px] rounded-[12px] border border-[#e2e8f0]">
              <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
                02 / NUESTRA VISIÓN
              </span>
              <h2 className="text-navy text-[24px] font-black mb-[14px]">
                Referentes en proyección deportiva
              </h2>
              <p className="text-[#5e6a7e] text-[15px] leading-[1.85] m-0">
                {protegerNombresPropios(
                  'Consolidarnos como un referente en la formación y el perfeccionamiento futbolístico, reconocidos por nuestro profesionalismo, metodología de enseñanza y compromiso con el desarrollo integral de nuestros deportistas, proyectando a nuestros jugadores hacia el fútbol formativo de Universidad de Chile.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Metodología */}
        <section className="py-[68px] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
              03 / METODOLOGÍA OFICIAL
            </span>
            <h2 className="text-navy text-[32px] min-[651px]:text-[40px] font-black leading-tight mb-[14px]">
              «Enseñamos el fútbol a la medida del niño»
            </h2>
            <p className="text-[#5e6a7e] text-[15px] leading-[1.85] max-w-[760px] mb-[36px]">
              Nuestro modelo está basado en el juego y en una enseñanza progresiva que respeta las
              capacidades, necesidades y etapas de desarrollo de cada jugador, abordando de manera
              integral los cinco aspectos fundamentales del fútbol:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[18px]">
              {ASPECTOS_METODOLOGIA.map((item, idx) => (
                <div
                  key={item.titulo}
                  className="border-t-2 border-red bg-[#f7f9fc] p-[22px] rounded-b-[10px]"
                >
                  <span className="text-[#aab4c6] font-black text-[12px] block mb-[8px]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-navy font-black text-[18px] mb-[10px]">{item.titulo}</h3>
                  <p className="text-[#5e6a7e] text-[13px] leading-[1.7] m-0">
                    {item.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Convicciones y Pilares */}
        <section className="py-[68px] border-b border-[#e2e8f0]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
              04 / NUESTRAS CONVICCIONES
            </span>
            <h2 className="text-navy text-[32px] min-[651px]:text-[40px] font-black leading-tight mb-[18px]">
              El fútbol es para todos y todas
            </h2>
            <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[22px] text-[#5e6a7e] text-[14.5px] leading-[1.8]">
              <p className="bg-[#f7f9fc] p-[24px] rounded-[10px] border border-[#e2e8f0] m-0">
                Creemos en el fútbol como una herramienta educativa que permite fomentar hábitos de
                vida saludable, fortalecer las habilidades sociales y contribuir al desarrollo
                integral de nuestros deportistas.
              </p>
              <p className="bg-[#f7f9fc] p-[24px] rounded-[10px] border border-[#e2e8f0] m-0">
                {protegerNombresPropios(
                  'Nuestras Escuelas Oficiales abren sus puertas sin importar las condiciones físicas o futbolísticas de quienes desean participar.'
                )}
              </p>
              <p className="bg-[#f7f9fc] p-[24px] rounded-[10px] border border-[#e2e8f0] m-0">
                Creemos en el trabajo, el esfuerzo, la perseverancia y la pasión como elementos
                fundamentales para alcanzar nuestros objetivos.
              </p>
            </div>

            {valores.length > 0 && (
              <div className="mt-[48px]">
                <h3 className="text-navy font-black text-[20px] mb-[8px]">
                  Nuestros Pilares Institucionales
                </h3>
                <p className="text-[#5e6a7e] text-[14px] mb-[20px]">
                  Promovemos además la perseverancia, la empatía, la solidaridad, el compañerismo
                  y el trabajo en equipo.
                </p>
                <div className="grid grid-cols-2 min-[901px]:grid-cols-5 gap-[14px]">
                  {valores.map((v) => (
                    <div
                      key={v.id}
                      className="bg-[#f7f9fc] border-t-2 border-red p-[18px] rounded-b-[8px] font-extrabold text-[13px] text-ink"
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

        {/* Beneficios Exclusivos */}
        <section className="py-[68px] bg-[#f7f9fc]">
          <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
            <span className="text-red text-[11px] font-black tracking-[2px] uppercase block mb-[12px]">
              05 / SER PARTE DE LA U
            </span>
            <h2 className="text-navy text-[32px] min-[651px]:text-[40px] font-black leading-tight mb-[32px]">
              {protegerNombresPropios('Beneficios exclusivos de nuestras Escuelas Oficiales')}
            </h2>

            <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[16px]">
              {BENEFICIOS.map((beneficio) => (
                <div
                  key={beneficio}
                  className="bg-white p-[20px] rounded-[10px] border border-[#e2e8f0] flex items-start gap-[14px]"
                >
                  <span className="w-[26px] h-[26px] rounded-full bg-red text-white font-black text-[13px] flex items-center justify-center shrink-0 mt-[1px]">
                    ✓
                  </span>
                  <p className="text-navy font-bold text-[15px] leading-[1.5] m-0">
                    {protegerNombresPropios(beneficio)}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Final */}
            <div className="mt-[56px] bg-navy text-white rounded-[14px] p-[32px] min-[651px]:p-[44px] flex flex-col min-[901px]:flex-row items-start min-[901px]:items-center justify-between gap-[24px]">
              <div>
                <span className="text-[#ff6267] text-[11px] font-black tracking-[1.8px] uppercase block mb-[6px]">
                  {protegerNombresPropios('GRACIAS POR SER PARTE DE LA FAMILIA AZUL')}
                </span>
                <h3 className="text-[24px] min-[651px]:text-[28px] font-black m-0 mb-[8px]">
                  ¿Listo para vivir la experiencia Azul?
                </h3>
                <p className="text-white/80 text-[15px] m-0">
                  {protegerNombresPropios(
                    'Únete a la Familia Azul y agenda tu clase de prueba en San Bernardo, Paine, Buin o Pirque.'
                  )}
                </p>
              </div>
              <Link
                href="/#inscripcion"
                className="inline-flex items-center justify-center rounded-[7px] px-[26px] py-[16px] font-extrabold text-[13px] bg-red text-white hover:bg-red-hover transition-colors shrink-0"
              >
                AGENDAR CLASE DE PRUEBA ↗
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}