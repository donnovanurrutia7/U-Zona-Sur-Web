import { fetchStrapi } from '@/lib/strapi-server';
import { GaleriaItem, GlobalConfig } from '@/types/strapi';
import { DEFAULT_GALERIA, DEFAULT_GLOBAL_CONFIG } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GaleriaGrid from '@/components/GaleriaGrid';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Galería Multimedia',
  description:
    'Revive los mejores momentos de nuestros entrenamientos, torneos nacionales, visitas al Centro Deportivo Azul (CDA), giras y ceremonias de premiación en la Zona Sur.',
  openGraph: {
    title: 'Galería Multimedia · Escuelas Oficiales U. de Chile Zona Sur',
    description:
      'Fotos y videos de nuestros jugadores en San Bernardo, Paine, Pirque y Buin.',
  },
};

export default async function GaleriaPage() {
  const [globalConfig, galeriaData] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<GaleriaItem[]>('/galeria-items?populate=*&sort=fecha:desc', []),
  ]);

  const items = galeriaData.length > 0 ? galeriaData : DEFAULT_GALERIA;

  return (
    <>
      <Navbar config={globalConfig} />
      <main className="bg-white min-h-[75vh] py-[64px] min-[651px]:py-[92px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="max-w-[760px] mb-[36px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              FAMILIA AZUL EN ACCIÓN
            </div>
            <h1 className="font-display uppercase leading-[0.9] tracking-[0.3px] text-[clamp(42px,6vw,70px)] text-navy m-0 mb-[16px]">
              GALERÍA <span className="text-red">MULTIMEDIA.</span>
            </h1>
            <p className="text-[#5e6a7e] text-[15.5px] leading-[1.8] m-0">
              Revive los mejores momentos de nuestros entrenamientos, torneos nacionales, visitas
              al CDA, giras y ceremonias de premiación.
            </p>
          </div>

          <GaleriaGrid items={items} />
        </div>
      </main>
      <Footer config={globalConfig} />
    </>
  );
}