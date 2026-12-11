import Link from 'next/link';
import { NosotrosSection } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface NosotrosProps {
  data: NosotrosSection;
}

export default function Nosotros({ data }: NosotrosProps) {
  const photoUrl = getStrapiMediaUrl(
    data.imagenEquipo,
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85'
  );
  const valores = data.valores ?? [];

  return (
    <section id="nosotros" className="py-[75px] min-[651px]:py-[105px] bg-white">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[35px] min-[901px]:gap-[70px] items-center">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              {data.kicker || '01 / SOMOS ZONA SUR'}
            </div>

            <h2 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[22px] text-navy">
              MUCHO MÁS
              <br />
              <span className="text-red">QUE FÚTBOL.</span>
            </h2>

            {data.parrafo1 && (
              <p className="text-[#5e6a7e] leading-[1.85] text-[15px] max-w-[650px] my-[15px]">
                {data.parrafo1}
              </p>
            )}

            {data.parrafo2 && (
              <p className="text-[#5e6a7e] leading-[1.85] text-[15px] max-w-[650px] my-[15px]">
                {data.parrafo2}
              </p>
            )}

            <div className="mt-[22px] flex flex-wrap gap-[22px]">
              <Link
                href="/historia"
                className="inline-block text-navy text-[12px] font-black border-b border-red pb-[5px] hover:text-red transition-colors no-underline"
              >
                CONOCE NUESTRA HISTORIA ↗
              </Link>
              <Link
                href="/proyecto"
                className="inline-block text-navy text-[12px] font-black border-b border-red pb-[5px] hover:text-red transition-colors no-underline"
              >
                MISIÓN, METODOLOGÍA Y BENEFICIOS ↗
              </Link>
            </div>
          </div>

          <div className="h-[370px] min-[901px]:h-[490px] rounded-[12px] overflow-hidden relative">
            <img
              src={photoUrl}
              alt="Jugadores entrenando fútbol"
              className="w-full h-full object-cover object-top block"
            />
            {data.etiquetaFoto && (
              <div className="absolute bottom-[22px] left-[22px] bg-red text-white px-[18px] py-[14px] text-[11px] font-black tracking-[1px]">
                {data.etiquetaFoto}
              </div>
            )}
          </div>
        </div>

        {valores.length > 0 && (
          <div className="grid grid-cols-2 min-[901px]:grid-cols-5 gap-[10px] gap-y-[25px] min-[901px]:gap-y-[10px] mt-[45px]">
            {valores.map((v) => (
              <div
                key={v.id}
                className="border-t-2 border-red pt-[17px] px-[5px] font-extrabold text-[12px] text-ink"
              >
                <b className="block text-[#aab4c6] text-[12px] mb-[10px]">{v.numero}</b>
                {v.nombre}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}