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
    esLogoOscuro: false,
  },
  {
    id: 2,
    etiquetaSuperior: '',
    nombre: 'CFYP Zona Sur',
    subtituloInferior: 'BY U DE CHILE ZONA SUR',
    logoUrl: '/assets/logo-cfyp-blanco.png',
    urlWeb: '/programas/detalle?slug=cfyp',
    esLogoOscuro: false,
  },
  {
    id: 3,
    etiquetaSuperior: 'AUSPICIADOR OFICIAL',
    nombre: 'TRAIN',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-atrain.png',
    urlWeb: 'https://www.instagram.com/trainchile/',
    esLogoOscuro: true,
  },
  {
    id: 4,
    etiquetaSuperior: 'COLABORADOR OFICIAL',
    nombre: 'CERDEP',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-roergep.png',
    urlWeb: 'https://www.cerdep.cl',
    esLogoOscuro: false,
  },
  {
    id: 5,
    etiquetaSuperior: 'ALIANZA DEPORTIVA',
    nombre: 'EXPERIENCIA TERRASSA',
    subtituloInferior: '',
    logoUrl: '/assets/sponsor-terrassa.png',
    urlWeb: 'https://www.experienceterrassa.com',
    esLogoOscuro: false,
  },
  {
    id: 6,
    etiquetaSuperior: 'PRODUCE Y ORGANIZA',
    nombre: 'Fútbol Producciones Zona Sur',
    subtituloInferior: '',
    logoUrl: '/assets/logo-fp-blanco.png',
    urlWeb: '/historia',
    esLogoOscuro: true,
  },
];

export default function Sponsors({
  auspiciadores = [],
  embeddedInFooter = false,
}: SponsorsProps) {
  const items =
    auspiciadores.length > 0
      ? auspiciadores.map((item, idx) => {
          const nombreLower = (item.nombre || '').toLowerCase();
          const esOscuro =
            nombreLower.includes('train') ||
            nombreLower.includes('fútbol producciones') ||
            nombreLower.includes('futbol producciones');

          return {
            id: item.documentId || item.id,
            etiquetaSuperior: item.etiquetaSuperior?.trim() || '',
            nombre: item.nombre,
            subtituloInferior: item.subtituloInferior?.trim() || '',
            logoUrl: getStrapiMediaUrl(
              item.logo,
              BLOQUES_RESPALDO[idx]?.logoUrl || '/assets/sponsor-atrain.png'
            ),
            urlWeb: item.url?.trim() || '',
            esLogoOscuro: esOscuro,
          };
        })
      : BLOQUES_RESPALDO;

  const textColor = embeddedInFooter ? 'text-white' : 'text-navy';

  const getLogoClassName = (esLogoOscuro: boolean, nombre: string) => {
    const base =
      'max-h-[68px] min-[901px]:max-h-[78px] max-w-[135px] min-[901px]:max-w-[155px] w-auto object-contain transition-transform duration-200 group-hover:scale-105';

    if (embeddedInFooter) {
      return esLogoOscuro ? `${base} brightness-0 invert` : base;
    }
    const nombreLower = nombre.toLowerCase();
    const esEscudoColor =
      nombreLower.includes('escuela') || nombreLower.includes('universidad');
    
    if (esLogoOscuro || esEscudoColor) return base;
    return `${base} brightness-0`;
  };
  const isEscudoU = (nombre: string) => {
    const n = nombre.toLowerCase();
    return n.includes('escuela') || n.includes('universidad');
  };

  const contenido = (
    <div
      className={
        embeddedInFooter
          ? 'border-b border-white/15 pb-[40px] mb-[40px] overflow-x-auto'
          : 'w-[min(1240px,calc(100%-44px))] mx-auto overflow-x-auto'
      }
    >
      <div className="grid grid-cols-6 min-w-[780px] gap-x-[16px] min-[901px]:gap-x-[24px] items-stretch">
        {items.map((item) => {
          const inner = (
            <div className="h-full flex flex-col items-center justify-between text-center">
              <div className="min-h-[18px] flex items-center justify-center mb-[10px]">
                {item.etiquetaSuperior && (
                  <span
                    className={`${textColor} text-[9.5px] min-[901px]:text-[10.5px] font-extrabold tracking-[1.2px] uppercase whitespace-nowrap`}
                  >
                    {item.etiquetaSuperior}
                  </span>
                )}
              </div>

              <div
                className={`h-[80px] flex items-center justify-center my-auto px-[4px] ${
                  !embeddedInFooter && isEscudoU(item.nombre)
                    ? 'w-[80px] rounded-full bg-navy p-[6px] shadow-sm'
                    : ''
                }`}
              >
                <img
                  src={item.logoUrl}
                  alt={item.nombre}
                  className={getLogoClassName(item.esLogoOscuro, item.nombre)}
                />
              </div>

              <div className="min-h-[18px] flex items-center justify-center mt-[10px]">
                {item.subtituloInferior && (
                  <span
                    className={`${textColor} text-[9.5px] min-[901px]:text-[10.5px] font-extrabold tracking-[1.2px] uppercase whitespace-nowrap`}
                  >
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
      className="bg-white py-[48px] border-t border-line"
    >
      {contenido}
    </section>
  );
}