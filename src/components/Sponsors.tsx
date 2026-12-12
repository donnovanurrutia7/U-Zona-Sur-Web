import { Auspiciador } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface SponsorsProps {
  auspiciadores?: Auspiciador[];
  embeddedInFooter?: boolean;
}

const BLOQUES_IMAGEN = [
  {
    key: 'escuela-u',
    etiquetaSuperior: '',
    nombre: 'Escuela Oficial Club Universidad de Chile',
    subtituloInferior: 'U DE CHILE ZONA SUR',
    fallbackLogo: '/assets/escudo-escuela-oficial.png',
    urlWeb: '',
  },
  {
    key: 'cfyp',
    etiquetaSuperior: '',
    nombre: 'CFYP Zona Sur',
    subtituloInferior: 'BY U DE CHILE ZONA SUR',
    fallbackLogo: '/assets/logo-cfyp-blanco.png',
    urlWeb: '/programas/detalle?slug=cfyp',
  },
  {
    key: 'train',
    etiquetaSuperior: 'AUSPICIADOR OFICIAL',
    nombre: 'TRAIN',
    subtituloInferior: '',
    fallbackLogo: '/assets/sponsor-atrain.png',
    urlWeb: 'https://www.instagram.com/trainchile/',
  },
  {
    key: 'cerdep',
    etiquetaSuperior: 'COLABORADOR OFICIAL',
    nombre: 'CERDEP',
    subtituloInferior: '',
    fallbackLogo: '/assets/sponsor-roergep.png',
    urlWeb: 'https://www.cerdep.cl',
  },
  {
    key: 'terrassa',
    etiquetaSuperior: 'ALIANZA DEPORTIVA',
    nombre: 'EXPERIENCIA TERRASSA',
    subtituloInferior: '',
    fallbackLogo: '/assets/sponsor-terrassa.png',
    urlWeb: 'https://www.experienceterrassa.com',
  },
  {
    key: 'fp',
    etiquetaSuperior: 'PRODUCE Y ORGANIZA',
    nombre: 'Fútbol Producciones Zona Sur',
    subtituloInferior: '',
    fallbackLogo: '/assets/logo-fp-blanco.png',
    urlWeb: '/historia',
  },
];

export default function Sponsors({
  auspiciadores = [],
  embeddedInFooter = false,
}: SponsorsProps) {
  const items = BLOQUES_IMAGEN.map((bloque) => {
    const matchStrapi = auspiciadores.find((a) =>
      a.nombre?.toLowerCase().includes(bloque.nombre.toLowerCase())
    );

    return {
      ...bloque,
      logoUrl: matchStrapi?.logo
        ? getStrapiMediaUrl(matchStrapi.logo, bloque.fallbackLogo)
        : bloque.fallbackLogo,
      urlWeb: matchStrapi?.url?.trim() || bloque.urlWeb,
    };
  });

  const contenido = (
    <div
      className={
        embeddedInFooter
          ? 'border-b border-white/15 pb-[44px] mb-[44px]'
          : 'w-[min(1240px,calc(100%-44px))] mx-auto'
      }
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 min-[901px]:grid-cols-6 gap-x-[24px] gap-y-[36px] items-stretch">
        {items.map((item) => {
          const inner = (
            <div className="h-full flex flex-col items-center justify-between text-center">
              {/* Espacio superior reservado para alinear todos los logos al centro */}
              <div className="min-h-[20px] flex items-center justify-center mb-[12px]">
                {item.etiquetaSuperior && (
                  <span className="text-white text-[10.5px] font-extrabold tracking-[1.4px] uppercase whitespace-nowrap">
                    {item.etiquetaSuperior}
                  </span>
                )}
              </div>

              {/* Contenedor del logotipo */}
              <div className="h-[88px] flex items-center justify-center my-auto">
                <img
                  src={item.logoUrl}
                  alt={item.nombre}
                  className="max-h-[82px] max-w-[165px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              {/* Espacio inferior para los escudos institucionales */}
              <div className="min-h-[20px] flex items-center justify-center mt-[12px]">
                {item.subtituloInferior && (
                  <span className="text-white text-[10.5px] font-extrabold tracking-[1.3px] uppercase whitespace-nowrap">
                    {item.subtituloInferior}
                  </span>
                )}
              </div>
            </div>
          );

          return item.urlWeb ? (
            <a
              key={item.key}
              href={item.urlWeb}
              target={item.urlWeb.startsWith('http') ? '_blank' : undefined}
              rel={item.urlWeb.startsWith('http') ? 'noopener noreferrer' : undefined}
              title={item.nombre}
              className="group no-underline block"
            >
              {inner}
            </a>
          ) : (
            <div key={item.key} className="group">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (embeddedInFooter) {
    return contenido;
  }

  return (
    <section
      aria-label="Auspiciadores oficiales y alianzas estratégicas"
      className=" border-t border-white/10"
    >
      {contenido}
    </section>
  );
}