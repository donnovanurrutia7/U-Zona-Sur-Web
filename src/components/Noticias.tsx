import { Noticia } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface NoticiasProps {
  noticias: Noticia[];
}

const FALLBACK_CARD_CONFIG = [
  {
    img: '/assets/image_02a5ee.jpg',
    imgClass: 'w-full h-[240px] min-[651px]:h-[220px] object-cover block',
    ctaText: 'CONOCE NUESTRAS ACTIVIDADES ↗',
    ctaHref: '#contacto',
  },
  {
    img: '/assets/gira-argentina-escuela.jpeg',
    imgClass: 'w-full h-[240px] min-[651px]:h-[260px] object-cover block',
    ctaText: 'VER PROYECCIÓN DEPORTIVA ↗',
    ctaHref: '#proyeccion',
  },
  {
    img: '/assets/promocion-matricula-gratis.jpeg',
    imgClass: 'w-full h-[360px] min-[651px]:h-[420px] object-contain bg-[#073a91] block',
    ctaText: 'CONSULTAR PROMOCIÓN ↗',
    ctaHref: '#inscripcion',
  },
];

export default function Noticias({ noticias }: NoticiasProps) {
  return (
    <section id="noticias" className="bg-surface py-[75px] min-[651px]:py-[105px]">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
          05 / NOTICIAS Y ACTIVIDADES
        </div>
        <h2 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[22px] text-navy">
          LA ESCUELA SE VIVE
          <br />
          <span className="text-red">DENTRO Y FUERA DE LA CANCHA.</span>
        </h2>

        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[18px] mt-[42px]">
          {noticias.map((noticia, idx) => {
            const preset = FALLBACK_CARD_CONFIG[idx % FALLBACK_CARD_CONFIG.length];
            const imgUrl = getStrapiMediaUrl(noticia.imagen, preset.img);

            return (
              <article
                key={noticia.documentId || noticia.id}
                className="bg-white rounded-[10px] overflow-hidden"
              >
                <img src={imgUrl} alt={noticia.titulo} className={preset.imgClass} />
                <div className="p-[24px]">
                  {noticia.categoria && (
                    <small className="text-red text-[10px] font-black tracking-[1px] uppercase">
                      {noticia.categoria}
                    </small>
                  )}
                  <h3 className="font-display text-[29px] leading-[1.05] uppercase text-navy my-[12px]">
                    {noticia.titulo}
                  </h3>
                  {noticia.resumen && (
                    <p className="text-[13px] leading-[1.7] text-[#687488] m-0">
                      {noticia.resumen}
                    </p>
                  )}
                  <a
                    href={preset.ctaHref}
                    className="inline-block mt-[19px] text-navy text-[12px] font-black border-b border-red pb-[5px]"
                  >
                    {preset.ctaText}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}