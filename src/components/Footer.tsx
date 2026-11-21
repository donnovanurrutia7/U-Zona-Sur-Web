import { GlobalConfig } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface FooterProps {
  config: GlobalConfig;
}

export default function Footer({ config }: FooterProps) {
  const logoSrc = getStrapiMediaUrl(config.logoHeader, '/assets/logo-header.webp');
  const waNumber = (config.telefonoWhatsApp || '56994320808').replace(/\D/g, '');
  const waText = encodeURIComponent(
    config.mensajeWhatsApp ||
      'Hola, quiero información sobre las Escuelas Oficiales Universidad de Chile Zona Sur'
  );

  return (
    <>
      <section id="contacto" className="py-[55px] bg-surface">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto flex justify-between items-center gap-[20px] flex-wrap">
          <div>
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
              SIGAMOS EN CONTACTO
            </div>
            <h2 className="font-display uppercase leading-[0.88] tracking-[0.3px] text-[45px] m-0 text-navy">
              ¿NOS VEMOS EN LA CANCHA?
            </h2>
          </div>
          <a
            href={config.instagramUrl || 'https://www.instagram.com/escuelasudechilezonasur/'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] bg-red text-white hover:bg-red-hover hover:-translate-y-[2px] transition-all duration-200"
          >
            VISITA NUESTRO INSTAGRAM ↗
          </a>
        </div>
      </section>

      <footer className="bg-navy text-white pt-[55px] pb-[25px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="grid grid-cols-1 min-[651px]:grid-cols-[1.2fr_1fr_1fr] gap-[20px] min-[651px]:gap-[25px] min-[901px]:gap-[50px] pb-[40px]">
            <div>
              <img
                src={logoSrc}
                alt="Club Universidad de Chile"
                className="w-[250px] max-w-full h-[90px] object-contain object-left block"
              />
              <p className="text-[12px] text-[#c4cde0] leading-[2] mt-[14px]">
                Pasión por el fútbol.
                <br />
                Compromiso con la formación.
              </p>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[1.5px] uppercase font-bold m-0 mb-[14px]">
                SIGAMOS EN CONTACTO
              </h4>
              <p className="text-[12px] text-[#c4cde0] leading-[2] m-0">
                Teléfono · +56 9 9432 0808
                <br />
                Instagram · @escuelasudechilezonasur
                <br />
                Correo · {config.correoContacto || 'jefetecnicoescuelasudechile@gmail.com'}
              </p>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[1.5px] uppercase font-bold m-0 mb-[14px]">
                EXPLORA
              </h4>
              <p className="text-[12px] text-[#c4cde0] leading-[2] m-0">
                <a href="#programas" className="hover:text-white">
                  Nuestros programas
                </a>
                <br />
                <a href="#sedes" className="hover:text-white">
                  Nuestras sedes
                </a>
                <br />
                <a href="#proyeccion" className="hover:text-white">
                  Proyección deportiva
                </a>
                <br />
                <a href="#noticias" className="hover:text-white">
                  Noticias y actividades
                </a>
              </p>
            </div>
          </div>

          <div className="border-t border-white/15 pt-[20px] text-[#93a2c2] text-[10px] block min-[651px]:flex justify-between gap-[20px] leading-[2]">
            <span>
              Privacidad y protección de datos · Escuelas Oficiales Universidad de Chile · Zona Sur
            </span>
            <span>
              Fotografías proporcionadas por la escuela · Datos de sedes según directorio oficial
            </span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${waNumber}?text=${waText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-[12px] bottom-[12px] min-[651px]:right-[22px] min-[651px]:bottom-[22px] bg-whatsapp text-white py-[15px] px-[19px] rounded-[40px] text-[12px] font-black shadow-[0_8px_25px_#0003] z-30 hover:brightness-95 transition"
      >
        WHATSAPP ↗
      </a>
    </>
  );
}