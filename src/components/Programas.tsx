import { Programa } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface ProgramasProps {
  programas: Programa[];
}

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80',
];

export default function Programas({ programas }: ProgramasProps) {
  return (
    <section id="programas" className="py-[75px] min-[651px]:py-[105px] bg-surface">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="block min-[651px]:flex justify-between items-end gap-[30px] mb-[44px]">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              03 / NIVELES DE ENSEÑANZA 
            </div>
            <h2 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[22px] min-[651px]:mb-0 text-navy">
              UNA METODOLOGÍA PARA 
              <br />
              <span className="text-red">CADA JUGADOR.</span>
            </h2>
          </div>
          <p className="text-[#5e6a7e] leading-[1.85] text-[15px] max-w-[390px] mt-[15px] min-[651px]:mt-0">
            Desde el primer pase hasta nuevos desafíos. Encuentra el programa que mejor se adapta a
            tu etapa.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[651px]:grid-cols-2 min-[901px]:grid-cols-6 gap-[16px]">
          {programas.map((prog, index) => {
            const imgUrl = getStrapiMediaUrl(
              prog.imagen,
              FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]
            );
            const isBottomRow = index === 3 || index === 4;
            const isLastOdd = index === programas.length - 1 && programas.length % 2 === 1;

            const spanClasses = [
              isBottomRow ? 'min-[901px]:col-span-3' : 'min-[901px]:col-span-2',
              isLastOdd ? 'min-[651px]:col-span-2' : 'min-[651px]:col-span-1',
            ].join(' ');

            return (
              <article
                key={prog.documentId || prog.id}
                className={`${spanClasses} bg-white border border-line rounded-[10px] overflow-hidden transition-all duration-200 hover:-translate-y-[5px] hover:shadow-[0_15px_35px_#071f6212]`}
              >
                <div className="w-full aspect-[4/3] bg-navy overflow-hidden">
                  <img
                    src={imgUrl}
                    alt={prog.titulo}
                    className="w-full h-full object-cover object-[center_20%] block"
                  />
                </div>
                <div className="p-[25px]">
                  <div className="text-[10px] tracking-[1.4px] text-red font-black">
                    {prog.etiquetaNumero || String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display text-[31px] uppercase my-[10px] text-navy leading-none whitespace-pre-line">
                    {prog.titulo}
                  </h3>
                  {prog.descripcion && (
                    <p className="text-[13px] leading-[1.7] text-[#647084] min-h-[65px] m-0">
                      {prog.descripcion}
                    </p>
                  )}
                  {prog.subtituloCorto && (
                    <>
                      <small className="text-[10px] font-extrabold text-[#8993a5] uppercase">
                        {prog.subtituloCorto}
                      </small>
                      <br />
                    </>
                  )}
                  <a
                    href={`/programas/detalle?slug=${encodeURIComponent(
                      prog.slug || prog.documentId || String(prog.id)
                    )}`}
                    className="inline-block mt-[19px] text-navy text-[12px] font-black border-b border-red pb-[5px] hover:text-red transition-colors"
                  >
                    {prog.destacado ? 'VER PROGRAMA DESTACADO ↗' : 'VER DETALLES DEL PROGRAMA ↗'}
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