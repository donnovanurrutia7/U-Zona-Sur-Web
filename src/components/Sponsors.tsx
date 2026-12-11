import { Auspiciador } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface SponsorsProps {
  auspiciadores?: Auspiciador[];
}

const DEFAULT_SPONSORS = [
  {
    id: 1,
    nombre: 'TRAIN',
    fallbackLogo: '/assets/sponsor-atrain.png',
    urlWeb: 'https://www.instagram.com/trainchile/',
  },
  {
    id: 2,
    nombre: 'CERDEP',
    fallbackLogo: '/assets/sponsor-roergep.png',
    urlWeb: 'https://www.cerdep.cl',
  },
  {
    id: 3,
    nombre: 'EXPERIENCE TERRASSA',
    fallbackLogo: '/assets/sponsor-terrassa.png',
    urlWeb: 'https://www.experienceterrassa.com',
  },
];

export default function Sponsors({ auspiciadores = [] }: SponsorsProps) {
  const items =
    auspiciadores.length > 0
      ? auspiciadores.map((item, idx) => ({
          id: item.documentId || item.id,
          nombre: item.nombre,
          logoUrl: getStrapiMediaUrl(
            item.logo,
            DEFAULT_SPONSORS[idx]?.fallbackLogo || '/assets/sponsor-atrain.png'
          ),
          urlWeb: item.urlWeb?.trim() || DEFAULT_SPONSORS[idx]?.urlWeb || '',
        }))
      : DEFAULT_SPONSORS.map((s) => ({
          id: s.id,
          nombre: s.nombre,
          logoUrl: s.fallbackLogo,
          urlWeb: s.urlWeb,
        }));

  return (
    <section
      aria-label="Auspiciadores oficiales y alianzas estratégicas"
      className="py-[28px] bg-[#f5f7fb] border-b border-[#e2e8f0]"
    >
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto text-center">
        <p className="text-navy/70 font-extrabold text-[11px] tracking-[0.16em] uppercase mb-[18px]">
          Auspiciadores Oficiales y Alianzas Estratégicas
        </p>

        <div className="flex flex-wrap items-center justify-center gap-[32px] min-[651px]:gap-[56px]">
          {items.map((sponsor) => {
            const img = (
              <img
                src={sponsor.logoUrl}
                alt={sponsor.nombre}
                className="max-h-[38px] w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-200"
              />
            );

            return sponsor.urlWeb ? (
              <a
                key={sponsor.id}
                href={sponsor.urlWeb}
                target="_blank"
                rel="noopener noreferrer"
                title={`Ir al sitio de ${sponsor.nombre}`}
                className="group flex items-center justify-center h-[42px] opacity-85 hover:opacity-100 hover:scale-105 transition-all"
              >
                {img}
              </a>
            ) : (
              <div
                key={sponsor.id}
                className="group flex items-center justify-center h-[42px] opacity-85 hover:opacity-100 transition-opacity"
              >
                {img}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}