import { PromocionActiva } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface PromoStripProps {
  data: PromocionActiva;
}

export default function PromoStrip({ data }: PromoStripProps) {
  if (data?.activa !== true) return null;

  const aficheSrc = getStrapiMediaUrl(
    data.afiche,
    '/assets/promocion-matricula-gratis.jpeg'
  );

  const tituloCompleto = `${data.titulo || ''} ${data.tituloDestacado || ''}`.trim();
  const whatsappUrl = `https://wa.me/56994320808?text=${encodeURIComponent(
    `¡Hola! Quisiera consultar por la promoción "${tituloCompleto}" en Escuelas Oficiales Universidad de Chile Zona Sur.`
  )}`;

  const mostrarWhatsapp = data.mostrarWhatsApp !== false;

  return (
    <section aria-label="Promoción de matrícula" className="py-[54px] bg-surface">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="grid grid-cols-1 min-[651px]:grid-cols-[0.85fr_1.15fr] gap-0 min-[651px]:gap-[34px] items-center bg-white border border-line rounded-[14px] overflow-hidden shadow-[0_12px_34px_#061f620c]">
          <div className="p-[27px] min-[651px]:p-[38px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              {data.kicker || 'PROMOCIÓN ESPECIAL · ZONA SUR'}
            </div>

            <h2 className="font-display text-[36px] min-[651px]:text-[42px] leading-[0.98] uppercase text-navy my-[10px]">
              {data.titulo}{' '}
              {data.tituloDestacado && (
                <span className="text-red">{data.tituloDestacado}</span>
              )}
            </h2>

            {data.descripcion && (
              <p className="text-[13px] leading-[1.8] text-[#687488] my-[13px]">
                {data.descripcion}
              </p>
            )}

            {data.vigenciaTexto && (
              <p className="text-[13px] leading-[1.8] text-[#687488] my-[13px]">
                <strong>{data.vigenciaTexto}</strong>
              </p>
            )}

            <div className="mt-[12px] flex flex-wrap gap-[10px]">
              {mostrarWhatsapp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-[8px] rounded-[7px] px-[20px] py-[14px] font-extrabold text-[12px] uppercase bg-[#25D366] text-white hover:brightness-95 transition-all duration-200"
                >
                  CONSULTAR POR WHATSAPP ↗
                </a>
              )}

              <a
                href="#inscripcion"
                className="inline-flex items-center justify-center gap-[8px] rounded-[7px] px-[20px] py-[14px] font-extrabold text-[12px] uppercase bg-red text-white hover:bg-red-hover hover:-translate-y-[2px] transition-all duration-200"
              >
                INSCRIBIRME AHORA ↗
              </a>
            </div>
          </div>

          <img
            src={aficheSrc}
            alt={tituloCompleto || 'Promoción o anuncio oficial Escuelas U. de Chile Zona Sur'}
            className="w-full h-auto max-h-[560px] min-[651px]:h-[430px] object-contain bg-[#073a91] block"
          />
        </div>
      </div>
    </section>
  );
}