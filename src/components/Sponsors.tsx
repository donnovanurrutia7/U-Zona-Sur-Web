import { Auspiciador } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface SponsorsProps {
  auspiciadores?: Auspiciador[];
  embeddedInFooter?: boolean;
}

const BLOQUES_RESPALDO = [
  {
    id: 1,
    etiquetaSuperior: '',
    nombre: 'Escuela Oficial Club Universidad de Chile',
    subtituloInferior: 'U DE CHILE ZONA SUR',
    logoUrl: '/assets/escudo-escuela-oficial.png',
    urlWeb: '',
  },
  {
    id: 2,
    etiquetaSuperior: '',
    nombre: 'CFYP Zona Sur',
    subtituloInferior: 'BY U DE CHILE ZONA SUR',
    logoUrl: '/assets/logo-cfyp-blanco.png',
    urlWeb: '/programas/detalle?slug=cfyp',
  },
  {
    id: 3,
    etiquetaSuperior: 'AUSPICIADOR OFICIAL',
    nombre: 'TRAIN',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-atrain.png',
    urlWeb: 'https://www.instagram.com/trainchile/',
  },
  {
    id: 4,
    etiquetaSuperior: 'COLABORADOR OFICIAL',
    nombre: 'CERDEP',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-roergep.png',
    urlWeb: 'https://www.cerdep.cl',
  },
  {
    id: 5,
    etiquetaSuperior: 'ALIANZA DEPORTIVA',
    nombre: 'EXPERIENCIA TERRASSA',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-terrassa.png',
    urlWeb: 'https://www.experienceterrassa.com',
  },
  {
    id: 6,
    etiquetaSuperior: 'PRODUCE Y ORGANIZA',
    nombre: 'Fútbol Producciones Zona Sur',
    subtituloInferior: '',
    logoUrl: '/assets/logo-fp-blanco.png',
    urlWeb: '/historia',
  },
];

export default function Sponsors({
  auspiciadores = [],
  embeddedInFooter = false,
}: SponsorsProps) {
  const items =
    auspiciadores.length > 0
      ? auspiciadores.map((item, idx) => ({
          id: item.documentId || item.id,
          etiquetaSuperior: item.etiquetaSuperior?.trim() || '',
          nombre: item.nombre,
          subtituloInferior: item.subtituloInferior?.trim() || '',
          logoUrl: getStrapiMediaUrl(
            item.logo,
            BLOQUES_RESPALDO[idx]?.logoUrl || '/assets/sponsor-atrain.png'
          ),
          urlWeb: item.url?.trim() || '',
        }))
      : BLOQUES_RESPALDO;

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
              <div className="min-h-[20px] flex items-center justify-center mb-[12px]">
                {item.etiquetaSuperior && (
                  <span className="text-white text-[10.5px] font-extrabold tracking-[1.4px] uppercase whitespace-nowrap">
                    {item.etiquetaSuperior}
                  </span>
                )}
              </div>

              <div className="h-[88px] flex items-center justify-center my-auto">
                <img
                  src={item.logoUrl}
                  alt={item.nombre}
                  className="max-h-[82px] max-w-[165px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>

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
              key={item.id}
              href={item.urlWeb}
              target={item.urlWeb.startsWith('http') ? '_blank' : undefined}
              rel={item.urlWeb.startsWith('http') ? 'noopener noreferrer' : undefined}
              title={item.nombre}
              className="group no-underline block"
            >
              {inner}
            </a>
          ) : (
            <div key={item.id} className="group">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (embeddedInFooter) return contenido;

  return (
    <section
      aria-label="Auspiciadores oficiales y alianzas estratégicas"
      className="bg-navy py-[54px] border-t border-white/10"
    >
      {contenido}
    </section>
  );
}