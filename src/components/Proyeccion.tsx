import Link from 'next/link';
import { ProyeccionSection } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface ProyeccionProps {
  data: ProyeccionSection;
}

export default function Proyeccion({ data }: ProyeccionProps) {
  const photoUrl = getStrapiMediaUrl(
    data.imagenLateral,
    '/assets/gira-argentina-escuela.jpeg'
  );
  const pilares = data.pilares ?? [];

  const kicker = data.kicker || '04 / PROYECCIÓN DEPORTIVA';
  const [tituloLinea1, tituloLinea2] = (
    data.titulo || 'ENTRENAR HOY.\nSOÑAR EN GRANDE.'
  ).split('\n');
  const textoImagen = data.textoImagen || 'EL TALENTO SE TRABAJA EN EQUIPO';
  const textoBoton = data.textoBoton || 'CONOCE NUESTRO PROYECTO ↗';
  const urlBoton = data.urlBoton || '/proyecto';

  return (
    <section
      id="proyeccion"
      className="bg-navy text-white relative overflow-hidden py-[75px] min-[651px]:py-[105px]"
    >
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[35px] min-[901px]:gap-[70px] items-center">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              {kicker}
            </div>

            <h2 className="font-display uppercase leading-[0.96] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[22px] text-white">
              {tituloLinea1}
              {tituloLinea2 && (
                <>
                  <br />
                  <span className="text-red">{tituloLinea2}</span>
                </>
              )}
            </h2>

            {data.descripcion && (
              <p className="text-[#c7d2e8] leading-[1.85] text-[15px] max-w-[650px] mb-[24px]">
                {data.descripcion}
              </p>
            )}

            <div className="border-t border-white/20">
              {pilares.map((step) => (
                <div
                  key={step.id}
                  className="grid grid-cols-[55px_1fr] gap-[16px] py-[22px] border-b border-white/20"
                >
                  <strong className="text-[#ff6267] font-display text-[30px] leading-none">
                    {step.numero}
                  </strong>
                  <div>
                    <h3 className="m-0 mb-[7px] text-[16px] font-bold text-white">
                      {step.titulo}
                    </h3>
                    <p className="m-0 text-[#c7d2e8] text-[13px] leading-[1.7]">
                      {step.descripcion}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href={urlBoton}
              className="inline-block mt-[19px] text-white text-[12px] font-black border-b border-red pb-[5px] hover:text-[#ff6267] transition-colors no-underline"
            >
              {textoBoton}
            </Link>
          </div>

          <div className="h-[300px] min-[651px]:h-[350px] min-[901px]:h-[480px] rounded-[10px] overflow-hidden relative">
            <img
              src={photoUrl}
              alt={textoImagen}
              className="w-full h-full object-cover opacity-[0.86] block"
            />
            <div className="absolute bottom-0 inset-x-0 p-[28px] bg-gradient-to-t from-navy to-transparent font-black text-[12px] tracking-[1.5px] text-white">
              {textoImagen}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}