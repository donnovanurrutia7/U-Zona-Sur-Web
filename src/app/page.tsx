import { fetchStrapi } from '@/lib/strapi-server';
import {
  GlobalConfig,
  HeroSection,
  PromocionActiva,
  NosotrosSection,
  ProyeccionSection,
  Programa,
  Sede,
  Noticia,
  Auspiciador,
  GaleriaItem,
} from '@/types/strapi';
import {
  DEFAULT_GLOBAL_CONFIG,
  DEFAULT_HERO,
  DEFAULT_PROMO,
  DEFAULT_NOSOTROS,
  DEFAULT_PROYECCION,
  DEFAULT_PROGRAMAS,
  DEFAULT_SEDES,
  DEFAULT_NOTICIAS,
  DEFAULT_AUSPICIADORES,
} from '@/lib/defaults';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Sponsors from '@/components/Sponsors';
import PromoStrip from '@/components/PromoStrip';
import Nosotros from '@/components/Nosotros';
import Noticias from '@/components/Noticias';
import Programas from '@/components/Programas';
import Proyeccion from '@/components/Proyeccion';
import Galeria from '@/components/Galeria';
import Sedes from '@/components/Sedes';
import InscripcionForm from '@/components/InscripcionForm';
import Footer from '@/components/Footer';

export default async function HomePage() {
  const [
    globalConfig,
    heroData,
    promoData,
    nosotrosData,
    noticias,
    programas,
    proyeccionData,
    galeriaItems,
    sedes,
    auspiciadores,
    
  ] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<HeroSection>('/hero-section?populate=*', DEFAULT_HERO),
    fetchStrapi<PromocionActiva>('/promocion-activa?populate=*', DEFAULT_PROMO),
    fetchStrapi<NosotrosSection>('/nosotros-section?populate=*', DEFAULT_NOSOTROS),
    fetchStrapi<Noticia[]>('/noticias?populate=*&sort=fechaPublicacion:desc', []),
    fetchStrapi<Programa[]>('/programas?populate=*&sort=orden:asc', []),
    fetchStrapi<ProyeccionSection>('/proyeccion-section?populate=*', DEFAULT_PROYECCION),
    fetchStrapi<GaleriaItem[]>('/galeria-items?populate=*&sort=fecha:desc', []),
    fetchStrapi<Sede[]>('/sedes?populate=*&sort=orden:asc', []),
    fetchStrapi<Auspiciador[]>('/auspiciadors?populate=*&sort=orden:asc', []),
  ]);

  const listaNoticias = noticias.length > 0 ? noticias : DEFAULT_NOTICIAS;
  const listaProgramas = programas.length > 0 ? programas : DEFAULT_PROGRAMAS;
  const listaSedes = sedes.length > 0 ? sedes : DEFAULT_SEDES;
  const listaAuspiciadores = auspiciadores.length > 0 ? auspiciadores : DEFAULT_AUSPICIADORES;

  return (
    <>
      <Navbar config={globalConfig} />
      <main>
        <Hero data={heroData} />
        <Sponsors auspiciadores={listaAuspiciadores} />
        <PromoStrip data={promoData} />
        <Nosotros data={nosotrosData} />
        <Noticias noticias={listaNoticias} />
        <Programas programas={listaProgramas} />
        <Proyeccion data={proyeccionData} />
        <Galeria items={galeriaItems} />
        <Sedes sedes={listaSedes} />
        <InscripcionForm sedes={listaSedes} programas={listaProgramas} />
      </main>
      <Footer config={globalConfig} />
    </>
  );
}