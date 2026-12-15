import { HeroSection } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface HeroProps {
  data: HeroSection;
}

export default function Hero({ data }: HeroProps) {
  const bgUrl = getStrapiMediaUrl(
    data.imagenFondo,
    'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=2000&q=85'
  );

  return (
    <section
      id="inicio"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(3,20,62,.95) 0%, rgba(3,20,62,.82) 45%, rgba(3,20,62,.18) 100%), url('${bgUrl}')`,
      }}
      className="min-h-[610px] min-[651px]:min-h-[650px] flex items-center text-white relative overflow-hidden bg-[58%_center] min-[651px]:bg-center bg-cover after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[8px] after:bg-red"
    >
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="relative z-10 max-w-[690px] py-[75px] min-[651px]:py-[95px]">
          <div className="text-[11px] font-black tracking-[2px] uppercase text-[#ff777b] mb-[22px]">
            {data.eyebrow || 'FÚTBOL FORMATIVO · ZONA SUR'}
          </div>

          <h1 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[66px] min-[651px]:text-[clamp(58px,8vw,106px)] m-0 mb-[24px] whitespace-pre-line">
            {data.tituloPrincipal || 'EL SUEÑO\nEMPIEZA'}{' '}
            <span className="block text-[#ff434a]">
              {data.tituloDestacado || 'EN LA CANCHA.'}
            </span>
          </h1>

          <p className="text-[14px] min-[651px]:text-[17px] leading-[1.8] max-w-[550px] text-[#e2e9f7] m-0 mb-[30px]">
            {data.descripcion}
          </p>

          <div className="flex flex-col min-[651px]:flex-row items-stretch min-[651px]:items-center gap-[12px] flex-wrap">
            <a
              href="#inscripcion"
              className="inline-flex items-center justify-center gap-[10px] rounded-[8px] px-[24px] py-[15px] font-extrabold text-[13px] tracking-[0.6px] uppercase text-white bg-gradient-to-tr from-[#b80d28] via-red to-[#ff3b4e] shadow-[0_10px_25px_-4px_rgba(220,20,60,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_14px_30px_-4px_rgba(220,20,60,0.65),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-[2px] transition-all duration-200 cursor-pointer"
            >
              ÚNETE A LA FAMILIA AZUL 💙 ↗
            </a>
            <a
              href="#programas"
              className="w-full min-[651px]:w-auto inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] border border-white bg-transparent text-white hover:bg-navy hover:border-navy transition-all duration-200"
            >
              CONOCE NUESTROS PROGRAMAS →
            </a>
          </div>

          {data.notaInferior && (
            <div className="mt-[58px] text-[11px] tracking-[1.5px] font-extrabold text-[#d4dcef]">
              {data.notaInferior}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}